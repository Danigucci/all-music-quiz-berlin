// Netlify calls this automatically after every verified (spam-checked) form submission.
// It sends the registration confirmation email, so nobody can make the site send mail by calling a URL.
import { getStore, connectLambda } from '@netlify/blobs';
import regEmail from '../lib/registration-email.js';
import { limits, EMAIL_RE } from '../lib/guard.mjs';

const { sendConfirmation, gameDateOf, VENUES } = regEmail;

// Make sure the submission really exists in Netlify (this URL can also be called directly)
async function verified(payload) {
  const token = process.env.NETLIFY_FORMS_TOKEN;
  if (!token) return payload; // no API token configured: fall back to the limits below
  if (!/^[a-f0-9]{24}$/i.test(String(payload.id || ''))) return null;
  const res = await fetch(`https://api.netlify.com/api/v1/submissions/${payload.id}`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) return null;
  const sub = await res.json();
  return sub && sub.form_name === 'registration' ? sub : null;
}

export const handler = async (event) => {
  let payload;
  try { payload = JSON.parse(event.body || '{}').payload; } catch { return { statusCode: 400, body: 'bad request' }; }
  if (!payload || payload.form_name !== 'registration') return { statusCode: 200, body: 'ignored' };

  const sub = await verified(payload);
  if (!sub) return { statusCode: 403, body: 'unknown submission' };
  const data = sub.data || {};

  const email = String(data.email || '').trim().toLowerCase();
  if (!EMAIL_RE.test(email)) return { statusCode: 200, body: 'no valid email' };
  // Only games from the schedule, and not ones that are over
  const date = gameDateOf(data.game);
  if (!date || !VENUES[date]) return { statusCode: 200, body: 'unknown game' };
  const [d, m, y] = date.split('.');
  if (Date.parse(`${y}-${m}-${d}T23:59:59+01:00`) < Date.now()) return { statusCode: 200, body: 'past game' };

  let store = null;
  try { connectLambda(event); store = getStore({ name: 'guard', consistency: 'strong' }); } catch (e) { console.error('guard store', e); }
  const ip = String(data.ip || payload.ip || 'unknown');
  const ok = await limits(store, [
    ['reg-mail-email', email, 2, 24 * 3600],      // one address gets at most 2 confirmations a day
    ['reg-mail-ip', ip, 8, 3600],                 // one connection: 8 registrations an hour
    ['reg-mail-day', 'all', 300, 24 * 3600],      // and never more than 300 mails a day in total
  ]);
  if (!ok) { console.warn('confirmation rate-limited', ip); return { statusCode: 200, body: 'rate limited' }; }

  const clip = (v, n) => String(v || '').slice(0, n);
  const r = await sendConfirmation({
    email, captain: clip(data.captain, 60), team: clip(data.team, 60), game: clip(data.game, 120),
    players: clip(data.players, 4), no_team: clip(data.no_team, 60),
  });
  return { statusCode: r.ok ? 200 : 502, body: r.ok ? 'sent' : r.error };
};
