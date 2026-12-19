# Handoff: salon offer, call/quote flow, portfolio, SEO & performance

> **Partly reverted.** The owner restored the approved frontend from `3a977ce`
> on branch `fix/restore-original-frontend`. Reverted:
> - the salon-first homepage (hero, salon section, navigation, metadata)
> - the rewritten salon, clinic and Booking & CRM pages
> - the new inner-page navigation and footers, and the "Book a free call" link targets
> - the salon booking demo
> - the chat assistant text
> - the form labels, copy and options (back to the approved ones)
>
> Still in place, behind the approved design:
> - time validation (visitor's own timezone added to the list, past slots hidden, server re-check)
> - retry and duplicate-submit protection
> - honest "not confirmed yet" emails
> - analytics events and consent-gated attribution
> - optimized blog images
> - `/portfolio`, the draft case studies, `trailingSlash`, tests and checks
>
> Sections below describe the original change set; anything they say about the
> homepage, navigation, salon page, demo or clinic copy no longer applies.

Branch: `feat/salon-offer-booking-portfolio`, based on `origin/main` at `3a977ce`.
Not pushed and not deployed. Production deploy, DNS and live settings are yours.

> Your local `main` was 28 commits behind GitHub (the blog, GA4 and US
> retargeting commits were missing locally). The branch starts from GitHub's
> `main`. Your one uncommitted local change (the `p:domain_verify` meta tag) was
> already in GitHub's `main`, so it was put aside with `git stash`, not lost.
> `git stash list` shows it; `git stash drop` removes it.

---

## 1. What changed

### Homepage and offer
- The hero now sells **salon & barbershop booking setup**: a clear deliverable plus two actions,
  **Request a Call or Quote** (→ `#book-meeting`) and **See the Booking Demo** (→ `/salon-booking-demo`).
  A line under the hero links clinic booking, CRM, websites and automation.
- New block **"Three ways to get online booking"**: setup on a ready-made platform, platform migration, and a custom build.
- Navigation: a **Booking Systems** menu (Salons, Clinics, Booking & CRM, Demo), plus Services, Portfolio, Blog, FAQ and Contact.
  Inner pages previously had **no navigation on phones**; they now have a **Menu** button.
- **Discover Our Work** → `/portfolio`. `/#portfolio` still works, because the section is always on the page now.
- Service cards: Automation, Custom Software and Integrations have no page of their own, so their card now says
  **"Book a call about this →"** and opens the call form with that service already chosen. Cards that have a page still say
  "Learn more"; the details popup now has a "Read the full page" link.
- Every "Book a free call" button on inner pages pointed to the **message** form (`/#contact`). They now point to the call-request form.

### `/salon-booking-software` (main sales page)
Rewritten around the three options, each with what's included and how you pay. Also covers staff calendars, reminders,
deposits, migration and integrations, an honest **"What it costs"** section (no prices, because none are approved), demo, call
and quote CTAs, links to the three salon guides, new FAQs, and updated Service + FAQ structured data.

### Call request and quote
- **What the backend does (checked):** `/api/send` only emails (Resend). There is no calendar and no inquiry database,
  so a "booking" was always a **preferred-time request**. The customer email used to say **"Meeting Confirmed!"**; it now says
  **"Call request received — not confirmed yet"**, and the thank-you page and admin email match.
- Time handling lives in one module, `assets/js/booking-time.js`, used by both the browser and the server:
  - every **IANA timezone**, starting on the visitor's own (detected), with manual override
  - "today" means today **in the chosen timezone** (it used to be the UTC date: wrong on US evenings and Pakistan early mornings)
  - past times and times less than 30 minutes away are not offered; if today has no times left, the earliest date is tomorrow
  - times that don't exist because of DST are refused; repeated times (clocks going back) resolve to the first one
  - the hint shows the team's Pakistan time and says when a pick is outside Mon–Sat 9–6 PKT
  - the **server checks the time again** before sending; the admin email shows the visitor's time, the team's time and UTC
- **Quote:** reuses the contact form. `#quote`, `/?lead=quote#contact` and the "Request a quote" buttons choose "Get a Quote", and it is sent as lead type `quote`.
- **Failures:** the visitor stays on the form with everything they typed, sees a retry message and a WhatsApp link.
  (Before, a failed send still went to the thank-you page.)
- **Duplicates:** a second click while sending is ignored. Each submission carries a `requestId`; the server answers a repeat
  as "already done" without emailing again (in memory per server instance, 15 minutes).
- Consent checkbox, Turnstile and the 5-per-hour rate limit are unchanged (all covered by tests).

### Analytics and attribution (existing GA4 + consent banner)
| Event | When | Parameters |
|---|---|---|
| `call_request` | thank-you page, only after the server confirmed the send | `lead_type: call_request` |
| `generate_lead` | same, for quote and contact forms | `lead_type: quote \| contact` |
| `whatsapp_click` | any WhatsApp link, every page | `page_path`, `link_location` |

No names, emails, phone numbers or message text are sent. Reloading the thank-you page does not count the lead again.
Campaign source (UTM tags, gclid/fbclid/msclkid, referring site, landing page) is included in the **admin email** with the lead type.
It is only saved in the browser after the visitor **accepts** analytics cookies, and it is removed on Reject. The cookie policy
and privacy policy have been updated to say this.

### Portfolio, case studies, demo
- **`/portfolio`** is a new indexable page. The 9 published projects are written into the HTML by `npm run prerender:portfolio`
  (from Supabase, or the live public API). It is linked from the nav, footer, homepage, salon page and thank-you page.
- **Case studies** `work/ferrano.html` and `work/college-management-system.html` are written from your own published project
  text only. They are **drafts (noindex, not linked, not in the sitemap)**; see section 4 and `docs/CASE-STUDIES.md`.
- **`/salon-booking-demo`** is a working sample: service → stylist → day and free slot → details → confirmation.
  It uses a fictional salon, makes **no network requests and stores nothing**, can be used with the keyboard only, and
  takes a deposit only on the long service.

### Copy checked against verified capabilities
- **Clinic privacy:** "our clinic builds have encrypted storage, audit trail…" was written as past fact, but there is no clinic
  booking project in the portfolio. It is now worded as safeguards **we put in the written scope**, plus a plain note that
  software alone does not make a practice HIPAA compliant. **You must confirm you will commit to these:** role-based access,
  encryption in transit and at rest, a change log, BAA-covered hosting.
- **App development: not changed, needs your answer.** The homepage FAQ, service card and chat assistant say "Android apps in
  Kotlin and Java"; `/app-development` and `llms.txt` say "Android **and iOS** from one codebase". The portfolio has no app project.
  Tell me which is true and I will make every page match.
- **Chat assistant** knowledge (`lib/site-knowledge.js`): salon offer, demo, portfolio, "a form submission is not a confirmed
  booking", and "never quote a price".

### Technical SEO and performance
- Unique titles, descriptions, one H1 and correct canonicals on every page, checked by the new `npm run check:seo`.
  All 22 sitemap URLs exist, are indexable, and their canonical is the same URL.
- `sitemap.xml`: adds `/portfolio` and `/salon-booking-demo`; lastmod updated on the pages that changed.
- `vercel.json`: **`"trailingSlash": false`**, so `/blog/` redirects to `/blog` (before, both returned 200).
- Kept as they were: `/thank-you` and `/verify` noindex (meta and header), staff portal noindex, true 404s, the `/dental-clinics` 301, HTTPS/HSTS headers.
- **No hreflang:** there are no alternate-language pages, so there is nothing to pair. The check fails if one is added without its pair.
- **Blog images:** all 28 Base64 images in all 9 posts (not only the salon guide) were moved to AVIF/WebP files at 720 px and
  1200 px in `public/images/blog/`, as responsive `<picture>` elements with width and height set. The first image loads eagerly
  at high priority; the rest load lazily. It is a reusable script (`npm run images:blog`) because the posts have no shared template.
- Lato Bold is preloaded on blog posts, because otherwise the opening paragraph moves when the font arrives.

---

## 2. Test results

| Check | Result |
|---|---|
| `npm test` (time handling + send API, fake `fetch`) | **19/19 pass**, also with the machine set to UTC, Karachi and Los Angeles |
| `npm run check:seo` | **pass** (28 pages, 22 sitemap URLs) |
| `npm run build` | ok |
| Browser end-to-end on the local dev server (Chrome, Puppeteer) | **85/85 pass** |

The browser run covered:
- **New York, Los Angeles, London, Berlin, Dubai and Karachi:** detected zone, earliest date, no past times, the value sent,
  the thank-you text and the team-time hint. London and Berlin were tested late at night, after their last slot, and moved to the next day as they should.
- **Failed send:** data kept, retry works with the same id.
- **Double click:** one request.
- **Attribution:** sent with UTMs; nothing stored before consent; stored after Accept; removed on Reject.
- **Events:** sent once, carry no personal data, and are not sent again on reload.
- **Quote:** the subject is chosen automatically and the request is sent as a quote.
- **Required-field errors:** an empty form is blocked.
- **Journey:** homepage → salon page → demo, by keyboard only → call form. The demo made no network requests.
- **Mobile (390 px):** no sideways scrolling on 8 pages; the mobile menu works.
- **Desktop dropdown:** works with the keyboard; closes on Escape and on a click outside.

Server-side cases (DST gap, invalid zone, past time, retry after failure, 5-per-hour limit, dry-run ignored in production) are in the unit tests.

**No real email, SMS, calendar invite or database write happened.** The local server ran with blank keys and `MAIL_DRY_RUN=1`.
Nothing was sent to production.

---

## 3. Performance

Lighthouse 12, mobile (412 px, simulated slow 4G and CPU throttling), median of 3 runs. Both versions were served by the same local
static server with Brotli, so only the page changed. The `/api` calls were stubbed. These are lab numbers, not field data.

| Page | Version | HTML size (Brotli) | Total page weight | Performance score | LCP | FCP | CLS |
|---|---|---|---|---|---|---|---|
| `/` | before | 11.7 KB | 169 KB | 97–99 | 1.78–1.83 s | 1.07–1.22 s | 0 |
| `/` | after | 12.7 KB | 177 KB | 98 | 1.78 s | 1.25 s | 0 |
| `/salon-booking-software` | before | 4.6 KB | 77 KB | 99–100 | 1.40–1.57 s | 1.40 s | 0.003 |
| `/salon-booking-software` | after | 6.4 KB | 94 KB | 100 | 1.37 s | 1.11 s | 0.001 |
| `/blog/online-booking-for-salon` | before | **343.9 KB** | 416 KB | **84** | **3.46 s** | **3.39 s** | 0 |
| `/blog/online-booking-for-salon` | after | **7.6 KB** | 103 KB | **100** | **1.57 s** | **0.97 s** | 0 |

SEO, Accessibility and Best Practices scored 100 on all six runs. The homepage weighs a little more because of the new salon section and the timezone module.
**Not measured:** live field data (Search Console Core Web Vitals or CrUX) and a run against a staging URL. There is no staging deploy;
run PageSpeed Insights on the preview URL once you have one.

---

## 4. Blocked items: what is missing and what happens meanwhile

| Item | Missing input | Current fallback |
|---|---|---|
| Real available slots, auto-confirmed calls | An approved calendar (Google Calendar or Cal.com), its API credentials, and the team's real hours and buffer rules | The call form sends a preferred time; the team confirms by email; nothing claims live availability |
| Starting price or project range | Pricing you have approved | "Quoted in writing at a fixed price after the free call"; nothing invented |
| Case studies (Ferrano, College Management System) | The client's written permission, verified outcome numbers, screenshot approval (and Ferrano's real domain) | Drafts, noindex and unlinked; steps in `docs/CASE-STUDIES.md` |
| A salon client project | A real salon client with permission | The `/salon-booking-demo` sample, clearly labelled as fictional |
| App development claims | Whether you deliver iOS/cross-platform apps | Copy left as it was; inconsistency flagged above |
| Clinic safeguards wording | Your confirmation that you will commit to those safeguards and a BAA | Worded as scope commitments, with a no-certification note |
| UK and UAE pages | A verified regional offer, consultation hours in local time, currency or quote details, and market-specific content | **No pages created**; no hreflang |
| Continental Europe pages | An approved market (which country or language) and native-quality localised copy | Not created |
| A CRM or inquiry database for attribution | There is no CRM or inquiry store; leads only arrive by email | Lead type and source are in every admin email; your reporting stays email-based |

To build the UK and UAE pages later, each needs: the offer in that market's terms; prices or quote basis in GBP or AED; consultation hours
in local time (UK, and Gulf GST); one or two genuinely local points (for example UK GDPR and the ICO for the UK, WhatsApp-first booking in the UAE);
and a decision on whether they are their own URLs (`/uk/...`). Only then do they get `hreflang` pairs, with an `x-default`.

---

## 5. Release steps (in this order)

1. Review the branch (`git diff origin/main...feat/salon-offer-booking-portfolio`) and open a PR.
2. Answer the open questions in sections 1 and 4: iOS, clinic safeguards, pricing.
3. **Environment variables:** no new required variables. Never set `MAIL_DRY_RUN` in Vercel production; it is ignored there anyway
   (when `VERCEL_ENV=production`). It is only for local testing:
   `SUPABASE_URL= SUPABASE_SERVICE_KEY= RESEND_API_KEY= MAIL_DRY_RUN=1 npm run dev`.
   The dev server now lets shell variables override `.env.local`; before, it always used the real keys, so local form tests sent real emails.
4. **No database migration** is needed.
5. Deploy a Vercel **preview**, then on the preview:
   - send one call request to an inbox you own; check both emails and the times in them
   - check that `/blog/` redirects to `/blog`
   - check `/portfolio`, `/salon-booking-demo` and one blog post's images
   - run PageSpeed Insights (mobile) on `/`, `/salon-booking-software` and `/blog/online-booking-for-salon`
6. Merge and deploy to production.
7. **GA4:** in Admin → Events, mark `call_request` and `generate_lead` as **key events**. `whatsapp_click` can be one too.
   Optionally, register `lead_type` and `link_location` as custom dimensions.
8. **Search Console:** resubmit `sitemap.xml`, and request indexing for `/`, `/salon-booking-software`, `/portfolio` and `/salon-booking-demo`.

## 6. Commands

```bash
npm run dev                  # local server
npm test                     # unit tests
npm run check                # tests + SEO checks
npm run build                # homepage cards + Tailwind/CSS
npm run prerender:portfolio  # refresh /portfolio after editing projects
npm run images:blog          # move Base64 images in new posts out to AVIF/WebP
```

New posts: **don't paste images as Base64**. If a post has them, run `npm run images:blog` before committing; `check:seo` fails until you do.
