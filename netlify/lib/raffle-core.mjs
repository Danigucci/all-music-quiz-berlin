import { createHash, randomBytes, randomInt } from 'node:crypto';
import { hasBannedWord } from './live-banned.mjs';

const MIN = 1;
const MAX = 90;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const sha256 = (s) => createHash('sha256').update(s).digest('hex');

// Team names are typed by hand, so 'Бублики', 'бублики!' and 'Бублик' must count as one team
const teamKey = (t) => String(t || '').toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, '');
const editDistance = (a, b) => {
  if (Math.abs(a.length - b.length) > 2) return 3;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
};
// 'Блэк рок' = 'Black Rock', 'Сукафрукты' = 'Sukafrukty': compare the consonants of the Latin spelling
const TR = { а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ж:'zh',з:'z',и:'i',й:'i',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya' };
const skeleton = (k) => [...k].map((c) => TR[c] ?? c).join('')
  .replace(/ck|c|q/g, 'k').replace(/w/g, 'v').replace(/x/g, 'ks').replace(/ph/g, 'f').replace(/th/g, 't')
  .replace(/[aeiouy]/g, '').replace(/(.)\1+/g, '$1');
const sameTeam = (a, b) => a === b || (skeleton(a).length >= 4 && skeleton(a) === skeleton(b)) || (Math.min(a.length, b.length) >= 4 && (a.includes(b) || b.includes(a)))
  || editDistance(a, b) <= (Math.min(a.length, b.length) >= 8 ? 2 : Math.min(a.length, b.length) >= 4 ? 1 : 0);
// Groups the issued numbers by team: returns number -> group id ('' = no team)
export function teamGroups(records) {
  const groups = [];
  const out = new Map();
  for (const r of records) {
    const k = teamKey(r.team);
    if (!k) { out.set(r.number, ''); continue; }
    let g = groups.find((x) => x.keys.some((y) => sameTeam(y, k)));
    if (!g) { g = { id: 'g' + groups.length, keys: [] }; groups.push(g); }
    if (!g.keys.includes(k)) g.keys.push(k);
    out.set(r.number, g.id);
  }
  return out;
}

export function createRaffle(store, { random = Math.random, sendEmail = async () => {}, teamFirst = false } = {}) {
  const normalizePrize = (p) => {
    const src = typeof p === 'string' ? { name: p } : (p || {});
    const name = String(src.name || '').trim().slice(0, 120);
    if (!name) return null;
    const instagram = String(src.instagram || '').trim().replace(/^@+/, '');
    const image = String(src.image || '').trim();
    const video = String(src.video || '').trim();
    const isSafeFilename = (f) => /^[A-Za-z0-9._-]{1,100}$/.test(f) && !f.startsWith('.');
    return {
      name,
      instagram: /^[A-Za-z0-9._]{1,30}$/.test(instagram) ? instagram : '',
      image: isSafeFilename(image) ? image : '',
      video: isSafeFilename(video) ? video : '',
    };
  };

  const readState = async () => {
    const state = (await store.get('state', { type: 'json' })) || { open: false, session: null, drawn: [] };
    return { ...state, prizes: (state.prizes || []).map(normalizePrize).filter(Boolean) };
  };
  const writeState = (state) => store.setJSON('state', state);

  const cleanPrizeList = (list) =>
    (Array.isArray(list) ? list : []).map(normalizePrize).filter(Boolean).slice(0, 200);

  const listIssued = async (session) => {
    const { blobs } = await store.list({ prefix: `s/${session}/n/` });
    const records = await Promise.all(blobs.map((b) => store.get(b.key, { type: 'json' })));
    return records.filter(Boolean).sort((a, b) => a.number - b.number);
  };

  const purgeAll = async () => {
    const { blobs } = await store.list({ prefix: 's/' });
    await Promise.all(blobs.map((b) => store.delete(b.key)));
  };

  async function publicStatus() {
    const state = await readState();
    return { open: state.open, session: state.session, min: MIN, max: MAX };
  }

  // Same mailbox written differently (Upper case, name+1@, g.m.a.i.l dots) counts as one person
  function personKey(email) {
    let [local, domain] = email.split('@');
    local = local.replace(/\+.*$/, '');
    if (domain === 'gmail.com' || domain === 'googlemail.com') { local = local.replace(/\./g, ''); domain = 'gmail.com'; }
    return `${local}@${domain}`;
  }

  async function claim({ name, email, team, deviceId, code, consent }) {
    const state = await readState();
    if (!state.open) return { status: 403, body: { error: 'closed' } };
    // Only people in the room know the code shown on the big screen
    if (state.code && String(code ?? '').trim() !== state.code) return { status: 403, body: { error: 'bad_code' } };

    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanName = String(name || '').trim().slice(0, 60);
    const cleanTeam = String(team || '').trim().slice(0, 60);
    const cleanDevice = String(deviceId || '');
    if (!EMAIL_RE.test(cleanEmail) || cleanEmail.length > 200) {
      return { status: 400, body: { error: 'invalid_email' } };
    }
    if (consent !== true) return { status: 400, body: { error: 'consent' } };
    if (!cleanName) return { status: 400, body: { error: 'invalid_name' } };
    if (!cleanTeam) return { status: 400, body: { error: 'invalid_team' } };
    if (hasBannedWord(cleanName) || hasBannedWord(cleanTeam)) return { status: 400, body: { error: 'banned_word' } };
    if (!/^[A-Za-z0-9-]{8,64}$/.test(cleanDevice)) {
      return { status: 400, body: { error: 'invalid_device' } };
    }

    const session = state.session;
    const emailKey = `s/${session}/e/${sha256(personKey(cleanEmail))}`;
    const deviceKey = `s/${session}/d/${cleanDevice}`;

    const existing = (await store.get(emailKey, { type: 'json' })) || (await store.get(deviceKey, { type: 'json' }));
    if (existing && existing.removed) return { status: 403, body: { error: 'removed' } };
    if (existing) return { status: 200, body: { number: existing.number, existing: true, session } };

    const issued = await listIssued(session);
    const taken = new Set(issued.map((r) => r.number));
    const free = [];
    for (let n = MIN; n <= MAX; n++) if (!taken.has(n)) free.push(n);

    // Numbers are handed out in order: the first guest gets 1, the next 2, and so on
    while (free.length) {
      const number = free.shift();
      const record = { number, name: cleanName, team: cleanTeam, email: cleanEmail, device: cleanDevice, at: new Date().toISOString(), consentAt: new Date().toISOString() };
      const numberKey = `s/${session}/n/${number}`;
      const { modified } = await store.setJSON(numberKey, record, { onlyIfNew: true });
      if (!modified) continue;

      const ref = { number };
      const emailWrite = await store.setJSON(emailKey, ref, { onlyIfNew: true });
      const deviceWrite = emailWrite.modified ? await store.setJSON(deviceKey, ref, { onlyIfNew: true }) : { modified: false };
      if (!emailWrite.modified || !deviceWrite.modified) {
        if (emailWrite.modified) await store.delete(emailKey);
        await store.delete(numberKey);
        const prior = (await store.get(emailKey, { type: 'json' })) || (await store.get(deviceKey, { type: 'json' }));
        if (prior) return { status: 200, body: { number: prior.number, existing: true, session } };
        return { status: 409, body: { error: 'conflict' } };
      }

      try { await sendEmail({ email: cleanEmail, name: cleanName, team: cleanTeam, number }); } catch (e) { console.error('raffle email failed', e); }
      return { status: 200, body: { number, existing: false, session } };
    }
    return { status: 409, body: { error: 'full' } };
  }

  const remainingPrizeIndexes = (state) => {
    const used = new Set((state.drawnPrizes || []).filter((i) => i != null));
    return (state.prizes || []).map((_, i) => i).filter((i) => !used.has(i));
  };

  async function adminStatus() {
    const state = await readState();
    const issued = state.session ? await listIssued(state.session) : [];
    const byNumber = new Map(issued.map((r) => [r.number, r]));
    const prizes = state.prizes || [];
    const drawnPrizes = state.drawnPrizes || [];
    return {
      open: state.open,
      session: state.session,
      code: state.code || null,
      max: MAX,
      issued: issued.length,
      participants: issued.map((r) => ({ number: r.number, name: r.name || '', team: r.team, email: r.email })),
      drawn: state.drawn.map((n, i) => ({
        number: n,
        name: byNumber.get(n)?.name || '',
        team: byNumber.get(n)?.team || '',
        email: byNumber.get(n)?.email || '',
        prize: drawnPrizes[i] != null ? prizes[drawnPrizes[i]] || null : null,
      })),
      prizes,
      remainingPrizeIndexes: remainingPrizeIndexes(state),
      pendingPrize: state.pendingPrize ?? null,
    };
  }

  async function adminOpen() {
    const prior = await readState();
    await purgeAll();
    const session = `${Date.now().toString(36)}${randomBytes(3).toString('hex')}`;
    await writeState({ open: true, session, code: String(randomInt(1000, 10000)), drawn: [], drawnPrizes: [], pendingPrize: null, prizes: prior.prizes || [] });
    return adminStatus();
  }

  async function adminSetPrizes(list) {
    const state = await readState();
    const prizes = cleanPrizeList(list);
    const pendingPrize = state.pendingPrize != null && state.pendingPrize < prizes.length ? state.pendingPrize : null;
    await writeState({ ...state, prizes, pendingPrize });
    return adminStatus();
  }

  async function adminClose() {
    const state = await readState();
    await writeState({ ...state, open: false });
    return adminStatus();
  }

  const undrawnCandidates = async (state) => {
    const issued = await listIssued(state.session);
    return issued.filter((r) => !state.drawn.includes(r.number));
  };

  // Step 1: the wheel picks which remaining prize is played for next.
  async function adminSpin() {
    const state = await readState();
    if (!state.session) return { status: 400, body: { error: 'no_session' } };
    const prizes = state.prizes || [];
    if (!prizes.length) return { status: 400, body: { error: 'no_prizes' } };
    if (state.pendingPrize != null && prizes[state.pendingPrize]) {
      return { status: 409, body: { error: 'already_spun', prizeIndex: state.pendingPrize, prize: prizes[state.pendingPrize] } };
    }
    const remaining = remainingPrizeIndexes(state);
    if (!remaining.length) return { status: 409, body: { error: 'no_prizes_left' } };
    if (!(await undrawnCandidates(state)).length) return { status: 409, body: { error: 'nothing_to_draw' } };
    // The prize on the last line of the list is the main one: it always comes last, the others in random order
    const mainIndex = prizes.length - 1;
    const pool = remaining.length > 1 ? remaining.filter((i) => i !== mainIndex) : remaining;
    const prizeIndex = pool[Math.floor(random() * pool.length)];
    await writeState({ ...state, pendingPrize: prizeIndex });
    return { status: 200, body: { prizeIndex, prize: prizes[prizeIndex], remainingPrizes: remaining.length } };
  }

  // Step 2: draw the winning number for the prize chosen by the wheel.
  async function adminDraw() {
    const state = await readState();
    if (!state.session) return { status: 400, body: { error: 'no_session' } };
    const prizes = state.prizes || [];
    const hasPrizes = prizes.length > 0;
    if (hasPrizes) {
      if (!remainingPrizeIndexes(state).length) return { status: 409, body: { error: 'no_prizes_left' } };
      if (state.pendingPrize == null || !prizes[state.pendingPrize]) return { status: 409, body: { error: 'spin_first' } };
    }
    const issued = await listIssued(state.session);
    let candidates = issued.filter((r) => !state.drawn.includes(r.number));
    if (!candidates.length) return { status: 409, body: { error: 'nothing_to_draw' } };
    const total = candidates.length;
    if (teamFirst) {
      // First every team gets one winner, only then the draw is fully random
      const group = teamGroups(issued);
      const won = new Set(state.drawn.map((n) => group.get(n)).filter(Boolean));
      const fresh = candidates.filter((r) => group.get(r.number) && !won.has(group.get(r.number)));
      if (fresh.length) candidates = fresh;
    }
    const winner = candidates[Math.floor(random() * candidates.length)];
    const prizeIndex = hasPrizes ? state.pendingPrize : null;
    await writeState({
      ...state,
      drawn: [...state.drawn, winner.number],
      drawnPrizes: [...(state.drawnPrizes || []), prizeIndex],
      pendingPrize: null,
    });
    return {
      status: 200,
      body: {
        number: winner.number,
        name: winner.name || '',
        team: winner.team,
        email: winner.email,
        remaining: total - 1,
        prizeIndex,
        prize: prizeIndex != null ? prizes[prizeIndex] : null,
      },
    };
  }

  async function adminPurge() {
    await purgeAll();
    await writeState({ open: false, session: null, drawn: [], drawnPrizes: [], pendingPrize: null, prizes: [] });
    return adminStatus();
  }

  // Host removes a ticket (fake or duplicate); that email and phone can't get a new number in this game
  async function adminRemove(number) {
    const state = await readState();
    const n = Number(number);
    if (!state.session || !Number.isInteger(n)) return adminStatus();
    const key = `s/${state.session}/n/${n}`;
    const rec = await store.get(key, { type: 'json' });
    if (rec && !state.drawn.includes(n)) {
      await store.setJSON(`s/${state.session}/e/${sha256(personKey(rec.email))}`, { removed: true });
      if (rec.device) await store.setJSON(`s/${state.session}/d/${rec.device}`, { removed: true });
      await store.delete(key);
    }
    return adminStatus();
  }

  return { publicStatus, claim, adminStatus, adminOpen, adminClose, adminSpin, adminDraw, adminPurge, adminSetPrizes, adminRemove };
}
