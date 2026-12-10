import { getStore } from '@netlify/blobs';
import { ipOf, adminLocked, adminFailed, guardStore } from '../lib/guard.mjs';
import { handleScoreboard } from '../lib/scoreboard-core.mjs';

export const config = { path: '/api/sport-scoreboard/*' };

export default async (req, context) => {
  const guard = guardStore(getStore);
  const ip = ipOf(req, context);
  const triesPassword = !!req.headers.get('x-admin-password');
  if (triesPassword && (await adminLocked(guard, ip))) {
    return new Response(JSON.stringify({ error: 'too_many_attempts' }), { status: 429, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
  }
  const route = new URL(req.url).pathname.replace(/^\/api\/sport-scoreboard\/?/, '');
  let body = {};
  if (req.method === 'POST') {
    try { body = await req.json(); } catch { body = {}; }
  }
  const { status, body: out } = await handleScoreboard(
    { route, method: req.method, password: req.headers.get('x-admin-password') || '', body },
    getStore({ name: 'sport-scoreboard', consistency: 'strong' }),
    process.env.SPORT_ADMIN_PASSWORD
  );
  if (triesPassword && status === 401) await adminFailed(guard, ip);
  return new Response(JSON.stringify(out), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
};
