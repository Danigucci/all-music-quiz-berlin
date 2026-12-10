import { getStore } from '@netlify/blobs';
import { handleNewsletter } from '../lib/newsletter-core.mjs';
import { ipOf, limits, adminLocked, adminFailed, guardStore, EMAIL_RE } from '../lib/guard.mjs';

async function listRegistrantEmails(siteId) {
  const token = process.env.NETLIFY_FORMS_TOKEN;
  const auth = { headers: { Authorization: `Bearer ${token}` } };
  const forms = await (await fetch(`https://api.netlify.com/api/v1/sites/${siteId}/forms`, auth)).json();
  const form = forms.find((f) => f.name === 'registration');
  if (!form) throw new Error('registration form not found');
  const emails = [];
  for (let page = 1; ; page += 1) {
    const res = await fetch(`https://api.netlify.com/api/v1/forms/${form.id}/submissions?per_page=100&page=${page}`, auth);
    if (!res.ok) throw new Error(`Netlify API ${res.status}`);
    const batch = await res.json();
    for (const sub of batch) {
      if (sub?.data?.botcheck || sub?.state === 'spam' || !sub?.data?.email) continue;
      emails.push(sub.data.email);
    }
    if (batch.length < 100) break;
  }
  return emails;
}

export const config = { path: '/api/newsletter/*' };

export default async (req, context) => {
  const url = new URL(req.url);
  const route = url.pathname.replace(/^\/api\/newsletter\/?/, '');
  let body = {};
  if (req.method === 'POST') {
    try { body = await req.json(); } catch { body = {}; }
  }
  const guard = guardStore(getStore);
  const ip = ipOf(req, context);
  const nojson = (status, obj) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
  const triesPassword = !!req.headers.get('x-admin-password');
  if (triesPassword && (await adminLocked(guard, ip))) return nojson(429, { error: 'too_many_attempts' });
  if (route === 'subscribe' && req.method === 'POST') {
    // Every subscribe sends a confirmation email: one per address a day, 5 per connection an hour, 150 a day in total
    const email = String(body?.email || '').trim().toLowerCase();
    if (!EMAIL_RE.test(email)) return nojson(400, { error: 'invalid email' });
    const ok = await limits(guard, [['nl-email', email, 1, 24 * 3600], ['nl-ip', ip, 5, 3600], ['nl-day', 'all', 150, 24 * 3600]]);
    if (!ok) return nojson(200, { ok: true }); // same answer as success, so the limit can't be probed
  }
  const out = await handleNewsletter(
    { route, method: req.method, query: Object.fromEntries(url.searchParams), password: req.headers.get('x-admin-password') || '', body },
    getStore({ name: 'newsletter', consistency: 'strong' }),
    { apiKey: process.env.RESEND_API_KEY, adminPassword: process.env.RAFFLE_ADMIN_PASSWORD, listRegistrantEmails: () => listRegistrantEmails(context.site.id) }
  );
  if (triesPassword && out.status === 401) await adminFailed(guard, ip);
  const headers = { 'cache-control': 'no-store' };
  if (out.html) return new Response(out.html, { status: out.status, headers: { ...headers, 'content-type': 'text/html; charset=utf-8' } });
  return new Response(JSON.stringify(out.json), { status: out.status, headers: { ...headers, 'content-type': 'application/json' } });
};
