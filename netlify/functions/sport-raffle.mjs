// Sport version of the prize raffle (raffle.mjs): same logic, its own numbers (blob store 'sport-raffle').
import { getStore } from '@netlify/blobs';
import { limit, exhausted, ipOf, adminLocked, adminFailed, guardStore } from '../lib/guard.mjs';
import { createHash, timingSafeEqual } from 'node:crypto';
import { createRaffle } from '../lib/raffle-core.mjs';

export const config = { path: '/api/sport-raffle/*' };

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const digest = (s) => createHash('sha256').update(String(s)).digest();

function isAdmin(req) {
  const expected = process.env.RAFFLE_ADMIN_PASSWORD;
  if (!expected) return null;
  const given = req.headers.get('x-admin-password') || '';
  return timingSafeEqual(digest(given), digest(expected));
}

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

async function sendEmail({ email, name, team, number }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;
  const teamLine = team ? `<p style="color:#666;">Команда: ${escapeHtml(team)}</p>` : '';
  const html = `
    <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; text-align:center;">
      <h2 style="color:#101010;">Твой номер для розыгрыша ⚽</h2>
      <p>Привет, ${escapeHtml(name || '')}!</p>
      <div style="font-size:64px; font-weight:800; color:#3f7a2a; margin:16px 0;">${number}</div>
      ${teamLine}
      <p>Сохрани это письмо или сделай скриншот — номер понадобится при розыгрыше призов. Удачи! ⚽</p>
      <p style="color:#999; font-size:12px; margin-top:24px;">KAIFZEIT Sport · Instagram: @kaifzeitsport</p>
    </div>`;
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'KAIFZEIT Sport <noreply@kaifzeit.com>',
      to: [email],
      subject: `Твой номер для розыгрыша: ${number}`,
      html,
    }),
  });
}


// Guests: at most 120 requests a minute per connection (a whole bar can share one), and 40 wrong room codes per 10 minutes (a whole bar shares one connection)
async function guestAllowed(guard, ip, bucket) {
  if (await exhausted(guard, 'code-fail', ip, 40)) return false;
  return limit(guard, bucket, ip, 120, 60);
}
const noteCode = async (guard, ip, res) => { if (res.body && res.body.error === 'bad_code') await limit(guard, 'code-fail', ip, 41, 600); };

export default async (req, context) => {
  const guard = guardStore(getStore);
  const ip = ipOf(req, context);
  const raffle = createRaffle(getStore({ name: 'sport-raffle', consistency: 'strong' }), { sendEmail });
  const route = new URL(req.url).pathname.replace(/^\/api\/sport-raffle\/?/, '');

  if (route === 'status' && req.method === 'GET') {
    return json(200, await raffle.publicStatus());
  }

  if (route === 'claim' && req.method === 'POST') {
    let data;
    try { data = await req.json(); } catch { return json(400, { error: 'bad_request' }); }
    if (!(await guestAllowed(guard, ip, 'claim'))) return json(429, { error: 'too_many_attempts' });
    const res = await raffle.claim(data || {});
    await noteCode(guard, ip, res);
    return json(res.status, res.body);
  }

  if (route.startsWith('admin/') && req.method === 'POST') {
    if (await adminLocked(guard, ip)) return json(429, { error: 'too_many_attempts' });
    const auth = isAdmin(req);
    if (auth === null) return json(503, { error: 'admin_not_configured' });
    if (!auth) { await adminFailed(guard, ip); return json(401, { error: 'unauthorized' }); }

    const action = route.slice('admin/'.length);
    if (action === 'status') return json(200, await raffle.adminStatus());
    if (action === 'open') return json(200, await raffle.adminOpen());
    if (action === 'close') return json(200, await raffle.adminClose());
    if (action === 'purge') return json(200, await raffle.adminPurge());
    if (action === 'remove') {
      let data;
      try { data = await req.json(); } catch { data = {}; }
      return json(200, await raffle.adminRemove(data?.number));
    }
    if (action === 'spin') {
      const { status, body } = await raffle.adminSpin();
      return json(status, body);
    }
    if (action === 'draw') {
      const { status, body } = await raffle.adminDraw();
      return json(status, body);
    }
    if (action === 'prizes') {
      let data;
      try { data = await req.json(); } catch { return json(400, { error: 'bad_request' }); }
      return json(200, await raffle.adminSetPrizes(data?.prizes));
    }
  }

  return json(404, { error: 'not_found' });
};
