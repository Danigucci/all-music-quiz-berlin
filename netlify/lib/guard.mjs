// Simple abuse protection shared by the functions: fixed-window rate limits kept in Netlify Blobs.
// Not perfectly atomic, but enough to stop scripts that hammer an endpoint.
import { createHash } from 'node:crypto';

const hash = (s) => createHash('sha256').update(String(s)).digest('hex').slice(0, 32);

// limit(store, 'join-ip', ip, 30, 60) -> true while there were fewer than 30 hits for this ip in the last 60 s window
export async function limit(store, bucket, key, max, windowSec, now = Date.now()) {
  if (!store) return true;
  const id = `rl/${bucket}/${hash(key || 'none')}`;
  let rec = null;
  try { rec = await store.get(id, { type: 'json' }); } catch { rec = null; }
  if (!rec || now >= rec.reset) rec = { n: 0, reset: now + windowSec * 1000 };
  if (rec.n >= max) return false;
  rec.n += 1;
  try { await store.setJSON(id, rec); } catch { /* never block a real user because of the limiter */ }
  return true;
}

// Several limits at once: all must pass. Each item: [bucket, key, max, windowSec]
export async function limits(store, list, now = Date.now()) {
  for (const [bucket, key, max, windowSec] of list) {
    if (!(await limit(store, bucket, key, max, windowSec, now))) return false;
  }
  return true;
}

// Client IP for v2 functions (context.ip) and v1 functions (event headers)
export const ipOf = (req, context) =>
  (context && context.ip) ||
  (req && req.headers && (typeof req.headers.get === 'function'
    ? req.headers.get('x-nf-client-connection-ip') || req.headers.get('x-forwarded-for')
    : req.headers['x-nf-client-connection-ip'] || req.headers['x-forwarded-for'])) ||
  'unknown';

export const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

// Has this key already used up its allowance (without counting a new hit)?
export async function exhausted(store, bucket, key, max, now = Date.now()) {
  if (!store) return false;
  try {
    const rec = await store.get(`rl/${bucket}/${hash(key || 'none')}`, { type: 'json' });
    return !!rec && now < rec.reset && rec.n >= max;
  } catch { return false; }
}

// Wrong admin passwords: after 30 wrong tries in 15 minutes from one connection, lock it out for the rest of the window
export const ADMIN_FAILS = 30;
export const adminLocked = (store, ip) => exhausted(store, 'admin-fail', ip, ADMIN_FAILS);
export const adminFailed = (store, ip) => limit(store, 'admin-fail', ip, ADMIN_FAILS + 1, 15 * 60);

export const guardStore = (getStore) => { try { return getStore({ name: 'guard', consistency: 'strong' }); } catch { return null; } };
