# Nexyra Studio — Agency Website

Static site with a Supabase back end: contact/booking emails, internship
certificate verification, and a dynamic portfolio — all managed from one admin
panel.
 
## Running locally

```bash
npm install
npm run dev
```

| | |
|---|---|
| Site | http://localhost:3000/ |
| Verify a certificate | http://localhost:3000/verify |
| Admin panel | http://localhost:3000/staff-portal |

Keys are read from `.env.local` (gitignored). See [DEPLOY.md](DEPLOY.md) for the
four variables the site needs.

## Documentation

| Document | What it covers |
|---|---|
| [DEPLOY.md](DEPLOY.md) | Deploying to Netlify or Vercel, environment variables, live URLs |
| [docs/VERIFY-SETUP.md](docs/VERIFY-SETUP.md) | First-time Supabase setup for certificate verification |
| [docs/ADMIN-GUIDE.md](docs/ADMIN-GUIDE.md) | Adding interns — admin panel and Supabase dashboard |
| [docs/PROJECTS-GUIDE.md](docs/PROJECTS-GUIDE.md) | Adding portfolio projects, images and results |
| [docs/supabase-setup.sql](docs/supabase-setup.sql) | Interns table, run once in the Supabase SQL editor |
| [docs/projects-setup.sql](docs/projects-setup.sql) | Projects table + image bucket, run once |
| [docs/CASE-STUDIES.md](docs/CASE-STUDIES.md) | Publishing a case study page in `work/` |
| [docs/HANDOFF-2026-12-salon-offer.md](docs/HANDOFF-2026-12-salon-offer.md) | Salon offer, call/quote flow, portfolio, SEO: changes, tests, release steps |

## Checks and build steps

```bash
npm test                     # time handling + send API (no network)
npm run check                # tests + SEO checks (titles, canonicals, sitemap, links, no Base64 images)
npm run build                # homepage cards + CSS
npm run prerender:portfolio  # rewrite /portfolio from the published projects
npm run images:blog          # move Base64 images in blog posts out to AVIF/WebP files
```

Testing the forms locally without sending real emails or touching Supabase:

```bash
SUPABASE_URL= SUPABASE_SERVICE_KEY= RESEND_API_KEY= MAIL_DRY_RUN=1 npm run dev
```

## Layout

```
index.html          Main site
verify.html         Public certificate verification  → /verify
portfolio.html      Client projects (pre-rendered)   → /portfolio
salon-booking-demo.html  Sample salon booking flow   → /salon-booking-demo
work/               Case studies                     → /work/<slug>
staff-portal.html   Admin panel: interns + projects  → /staff-portal

lib/                Logic, shared by both platforms
  verify-core.js      certificate lookup
  admin-core.js       add / edit / delete intern records
  projects-core.js    portfolio list, CRUD and image upload
  send-core.js        contact & booking emails

api/                Vercel wrappers        → /api/<name>
netlify/functions/  Netlify wrappers       → /api/<name> via netlify.toml

assets/             CSS and page scripts
dev-server.mjs      Local server; mirrors the production routes
```

Behaviour changes go in `lib/`. The wrappers only translate between each
platform's request format and the shared core.
