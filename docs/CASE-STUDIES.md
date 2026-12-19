# Case studies (`/work/<slug>`)

Each case study is a static page in `work/<slug>.html`, where `<slug>` matches
the project's slug in the admin panel. Two are drafted:

| Page | Status | Missing before it can be published |
|---|---|---|
| `work/ferrano.html` | Draft (noindex, not linked) | Client's written OK to publish; verified outcome numbers (e.g. consultation requests per month before/after); confirm the screenshot may be used; confirm the live URL (currently `ferrano.vercel.app`, not a client domain) |
| `work/college-management-system.html` | Draft (noindex, not linked) | College's written OK to publish (government institution: check who may approve); verified outcome numbers; confirm the screenshot may be used |

The text in both comes only from the project descriptions already published in
the admin panel. Nothing was added that the client has not seen.

## Publishing a draft

1. Get the client's approval in writing and keep it with the project files.
2. In the page, replace the "Outcomes" note with the verified numbers, or
   delete that section if there are none.
3. Delete the HTML comment and the "Draft case study" note at the top.
4. Change `<meta name="robots" content="noindex, follow" />` to
   `index, follow`, and the badge text from "Case study (draft)" to "Case study".
5. Add the URL to `sitemap.xml`.
6. Run `npm run prerender:portfolio`. The portfolio card then gets a
   "Read the case study" link automatically (it only links pages that are not noindex).
7. Run `npm run check` before deploying.

## Never

Invent testimonials, metrics or screenshots, or publish a client's name or
work without their permission.
