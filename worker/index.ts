/**
 * Cloudflare Worker: serves the static Astro build (ASSETS binding), sends old-site URLs to their
 * new homes, and handles the "Message us" form at POST /api/contact.
 *
 * Form delivery (Worker secrets/vars — first one configured wins):
 *   RESEND_API_KEY + LEAD_TO (+ optional LEAD_FROM)  -> email via Resend
 *   LEAD_WEBHOOK_URL                                  -> JSON POST (Zapier, Make, etc.)
 * With neither set, messages are only written to the Worker logs.
 *
 * NOTE: this is a medical practice. Keep the form to general questions — it is not a place for
 * patients to send health information.
 */
import { legacyRedirect } from './redirects';

interface Env {
  ASSETS: Fetcher;
  RESEND_API_KEY?: string;
  LEAD_TO?: string;
  LEAD_FROM?: string;
  LEAD_WEBHOOK_URL?: string;
}

const PROD_HOSTS = ['duncaneye.com', 'www.duncaneye.com'];
const clean = (v: FormDataEntryValue | null, max = 2000) => String(v ?? '').trim().slice(0, max);

async function handleContact(request: Request, env: Env): Promise<Response> {
  const form = await request.formData();
  const back = (path: string) => Response.redirect(new URL(path, request.url).toString(), 303);
  if (clean(form.get('company_website'))) return back('/thank-you/'); // honeypot

  const lead = {
    name: clean(form.get('name'), 200),
    email: clean(form.get('email'), 200),
    phone: clean(form.get('phone'), 50),
    message: clean(form.get('message'), 5000),
    page: request.headers.get('referer') ?? '',
    submittedAt: new Date().toISOString(),
  };
  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return back('/contact/?error=1#message-us');

  const text = `New message from duncaneye.com\n\nName: ${lead.name}\nEmail: ${lead.email}\nPhone: ${lead.phone || '(none)'}\n\nMessage:\n${lead.message || '(none)'}\n\nPage: ${lead.page}\nSubmitted: ${lead.submittedAt}`;
  try {
    if (env.RESEND_API_KEY && env.LEAD_TO) {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env.LEAD_FROM ?? 'Duncan Eye Website <website@duncaneye.com>',
          to: env.LEAD_TO.split(',').map((s) => s.trim()),
          reply_to: lead.email,
          subject: `Website message: ${lead.name}`,
          text,
        }),
      });
      if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
    } else if (env.LEAD_WEBHOOK_URL) {
      const r = await fetch(env.LEAD_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) });
      if (!r.ok) throw new Error(`Webhook ${r.status}`);
    } else {
      console.log('MESSAGE (no delivery configured)', JSON.stringify({ ...lead, message: `[${lead.message.length} chars]` }));
    }
  } catch (err) {
    console.error('Message delivery failed', err);
  }
  return back('/thank-you/');
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });
      return handleContact(request, env);
    }

    const to = legacyRedirect(url.pathname);
    if (to) return Response.redirect(new URL(to, url).toString(), 301);

    // Anything not on the production hostname (review copies, workers.dev) stays out of search
    const isProd = PROD_HOSTS.includes(url.hostname);
    if (!isProd && url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nDisallow: /\n', { headers: { 'Content-Type': 'text/plain' } });
    }
    const res = await env.ASSETS.fetch(request);
    if (isProd) return res;
    const out = new Response(res.body, res);
    out.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return out;
  },
} satisfies ExportedHandler<Env>;
