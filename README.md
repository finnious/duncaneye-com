# duncaneye.com — v1 (as-is)

Astro + Tailwind CSS rebuild of duncaneye.com (WordPress/Divi), matching the current site's layout and content. Hosted on Cloudflare Workers (static assets + a small Worker).

- `src/data/site.json` — all page content, pulled from the live WordPress site
- `src/data/site.ts` — address, phone, hours, nav, form PDFs
- `worker/index.ts` — serves the site, 301s old URLs (`worker/redirects.ts`), handles the contact form at `/api/contact`, and noindexes every host except duncaneye.com
- Review copy: https://duncaneye-v1.creatingvaluellc.com

## Contact form delivery
Set Worker secrets: `RESEND_API_KEY` + `LEAD_TO` (email via Resend) or `LEAD_WEBHOOK_URL`. With neither, messages only go to Worker logs.

## Commands
`npm run dev` · `npm run build` · `npm run deploy`

## Launch
Change `routes` in `wrangler.jsonc` to duncaneye.com / www.duncaneye.com and point DNS at Cloudflare.
