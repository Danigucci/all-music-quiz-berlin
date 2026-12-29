import { getStore } from '@netlify/blobs';
import { limit, exhausted, ipOf, adminLocked, adminFailed, guardStore } from '../lib/guard.mjs';
import { createHash, timingSafeEqual } from 'node:crypto';
import { createLive } from '../lib/live-core.mjs';

export const config = { path: '/api/live/*' };

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const digest = (s) => createHash('sha256').update(String(s)).digest();

// The host can use its own password or fall back to the raffle one
function isAdmin(req) {
  const expected = process.env.LIVE_ADMIN_PASSWORD || process.env.RAFFLE_ADMIN_PASSWORD;
  if (!expected) return null;
  const given = req.headers.get('x-admin-password') || '';
  return timingSafeEqual(digest(given), digest(expected));
}

const readBody = async (req) => {
  try { return (await req.json()) || {}; } catch { return null; }
};


// Guests: at most 120 requests a minute per connection (a whole bar can share one), and 40 wrong room codes per 10 minutes (a whole bar shares one connection)
async function guestAllowed(guard, ip, bucket) {
  if (await exhausted(guard, 'code-fail', ip, 40)) return false;
  return limit(guard, bucket, ip, 120, 60);
}
const noteCode = async (guard, ip, res) => { if (res.body && res.body.error === 'bad_code') await limit(guard, 'code-fail', ip, 41, 600); };

export default async (req, context) => {
  const guard = guardStore(getStore);
  const ip = ipOf(req, context);
  const live = createLive(getStore({ name: 'live', consistency: 'strong' }));
  const url = new URL(req.url);
  const route = url.pathname.replace(/^\/api\/live\/?/, '');

  if (route === 'state' && req.method === 'GET') {
    return json(200, await live.view(url.searchParams.get('pid') || ''));
  }

  if ((route === 'join' || route === 'answer' || route === 'mark' || route === 'claim') && req.method === 'POST') {
    const data = await readBody(req);
    if (!data) return json(400, { error: 'bad_request' });
    if (route === 'join' && !(await guestAllowed(guard, ip, 'join'))) return json(429, { error: 'too_many_attempts' });
    const res = await live[route](data);
    if (route === 'join') await noteCode(guard, ip, res);
    return json(res.status, res.body);
  }

  if (route.startsWith('admin/') && req.method === 'POST') {
    if (await adminLocked(guard, ip)) return json(429, { error: 'too_many_attempts' });
    const auth = isAdmin(req);
    if (auth === null) return json(503, { error: 'admin_not_configured' });
    if (!auth) { await adminFailed(guard, ip); return json(401, { error: 'unauthorized' }); }

    const data = (await readBody(req)) || {};
    const action = route.slice('admin/'.length);
    if (action === 'status') return json(200, await live.hostStatus());
    if (action === 'new') return json(200, await live.newGame(data));
    if (action === 'set') return json(200, await live.pickSet(data));
    if (action === 'close') return json(200, await live.close());
    if (action === 'next') return json(200, await live.next(data));
    if (action === 'reveal') return json(200, await live.reveal(data));
    if (action === 'announce') return json(200, await live.announce(data));
    if (action === 'kick') return json(200, await live.kick(data));
    if (action === 'prizes') {
      await live.setPrizes(data.reset ? null : data.prizes);
      await live.setSpecial(data.reset ? null : data.special);
      return json(200, await live.hostStatus());
    }
    if (action === 'special') return json(200, await live.announceSpecial(data));
  }

  return json(404, { error: 'not_found' });
};
