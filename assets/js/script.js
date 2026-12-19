/* =================== ICONS =================== */
// Inline SVG line icons (24px grid), coloured by the card's accent via currentColor
const ICON_PATHS = {
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  smartphone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  pen: '<path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
};

function icon(name) {
  return `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ""}</svg>`;
}

/* =================== DATA =================== */
const whyData = [
  {
    icon: "target",
    title: "Built Around Bookings",
    description:
      "Every page we build has one job: turn a visitor into a call, a WhatsApp message or a booked appointment. Clear offers, clear buttons, nothing in the way.",
  },
  {
    icon: "zap",
    title: "Fast & Mobile-First",
    description:
      "Most customers search on their phone. We build sites that load quickly and work properly on small screens, because a slow site loses the sale.",
  },
  {
    icon: "chart",
    title: "Honest Reporting",
    description:
      "A short monthly report in plain English: calls, form enquiries, bookings and Google rankings. If something isn't working, we tell you and change it.",
  },
  {
    icon: "globe",
    title: "Local & International",
    description:
      "Clients across Pakistan and abroad. We work remotely in clear English and keep hours that overlap the US, UK, Europe and the Gulf.",
  },
];

const benefitsData = [
  {
    icon: "mapPin",
    title: "Found on Google Maps",
    description:
      "We set up and optimise your Google Business Profile and local SEO so nearby customers see you when they search.",
  },
  {
    icon: "calendar",
    title: "Online Booking",
    description:
      "Let customers book or request a call any time, from any device, without waiting on the phone.",
  },
  {
    icon: "smartphone",
    title: "Works on Every Phone",
    description:
      "Responsive pages, readable text and tap-friendly buttons, tested on the phones your customers actually use.",
  },
  {
    icon: "users",
    title: "Direct Contact",
    description:
      "You talk to the people building your site and running your campaigns, by WhatsApp, email or a call.",
  },
];

// Homepage service groups, in display order
const serviceGroups = [
  "Booking, CRM & Calling",
  "Automation & Custom Software",
  "Web, Apps & Marketing",
];

const servicesData = [
  {
    icon: "calendar",
    title: "Online Appointment Systems",
    url: "/booking-crm-systems",
    group: "Booking, CRM & Calling",
    description:
      "Let customers book 24/7 from your website, Google or WhatsApp, with live availability and no double bookings.",
    keypoints: [
      "Online booking on your website & Google profile",
      "Live availability across staff, rooms & locations",
      "Booking confirmations by email, SMS or WhatsApp",
      "Rescheduling & cancellation links",
      "Deposits or prepayment (optional)",
      "Calendar sync with Google & Outlook",
    ],
  },
  {
    icon: "users",
    title: "Customer CRM",
    url: "/booking-crm-systems",
    group: "Booking, CRM & Calling",
    description:
      "One place for every customer's details, deals, messages and follow-ups, so nobody falls through the cracks.",
    keypoints: [
      "Customer profiles & history",
      "Lead tracking from enquiry to sale",
      "Follow-up tasks & recalls",
      "Notes, tags & segments",
      "Messaging history in one place",
      "Reports on new customers & bookings",
    ],
  },
  {
    icon: "bell",
    title: "Automated Reminders",
    url: "/booking-crm-systems",
    group: "Booking, CRM & Calling",
    description:
      "Automatic SMS, WhatsApp and email reminders that cut no-shows and bring customers back again.",
    keypoints: [
      "Appointment reminders before each visit",
      "SMS, WhatsApp & email channels",
      "Repeat-visit & renewal reminders",
      "Review requests after the visit",
      "Custom timing & message templates",
      "Two-way confirm / reschedule replies",
    ],
  },
  {
    icon: "phone",
    title: "Calling Systems",
    url: "/booking-crm-systems",
    group: "Booking, CRM & Calling",
    description:
      "Business phone and call-handling setup so every call is answered, routed or followed up, even after hours.",
    keypoints: [
      "Cloud phone numbers & call routing",
      "IVR menus & after-hours handling",
      "Missed-call text-back",
      "Call recording & call logs",
      "Call tracking for marketing campaigns",
      "CRM integration for every call",
    ],
  },
  {
    icon: "zap",
    title: "Business Automation",
    url: "#book-meeting",
    group: "Automation & Custom Software",
    description:
      "Automate the repetitive work — forms, follow-ups, data entry and reports — so your team can focus on customers.",
    keypoints: [
      "Workflow mapping & process audit",
      "Form-to-CRM & lead routing automation",
      "Automatic follow-up sequences",
      "Invoices, documents & data entry automation",
      "Scheduled reports & alerts",
      "Tools like Zapier, Make & n8n, or custom code",
    ],
  },
  {
    icon: "code",
    title: "Custom Software",
    url: "#book-meeting",
    group: "Automation & Custom Software",
    description:
      "Web-based software built around how your business works, when off-the-shelf tools don't fit.",
    keypoints: [
      "Requirement analysis & planning",
      "Custom dashboards & admin panels",
      "Internal tools & portals",
      "Secure user accounts & roles",
      "Cloud hosting & backups",
      "Ongoing support & improvements",
    ],
  },
  {
    icon: "link",
    title: "Integrations",
    url: "#book-meeting",
    group: "Automation & Custom Software",
    description:
      "Connect the tools you already use — booking, CRM, payments, WhatsApp, email and accounting — so data flows automatically.",
    keypoints: [
      "API integrations between your systems",
      "WhatsApp Business & SMS integration",
      "Payment gateway integration",
      "Google, Meta & calendar integrations",
      "Data sync & migration",
      "Webhooks & custom connectors",
    ],
  },
  {
    icon: "monitor",
    title: "Web Development",
    url: "/web-development",
    group: "Web, Apps & Marketing",
    description:
      "Fast, mobile-friendly websites and landing pages with online booking, built to turn visitors into enquiries.",
    keypoints: [
      "UX/UI design & prototyping",
      "Responsive web development",
      "Online booking & contact forms",
      "Landing page & funnel building",
      "Website speed & core web vitals",
      "CMS setup & team training",
    ],
  },
  {
    icon: "smartphone",
    title: "App Development",
    url: "/app-development",
    group: "Web, Apps & Marketing",
    description:
      "Android apps for bookings, customer portals and internal teams, designed to be simple to use and easy to scale.",
    keypoints: [
      "Requirement analysis & project planning",
      "UI/UX design & prototyping",
      "Kotlin & Java development",
      "API integration & backend setup",
      "Testing & performance optimization",
      "Publishing & ongoing updates",
    ],
  },
  {
    icon: "search",
    title: "Digital Marketing & SEO",
    url: "/seo-digital-marketing",
    group: "Web, Apps & Marketing",
    description:
      "Rank on Google Search and Google Maps, and run Google and Meta ads that turn clicks into bookings.",
    keypoints: [
      "Google Business Profile & local SEO",
      "Technical SEO & keyword research",
      "Paid ads (Google, Meta, TikTok)",
      "Social media marketing & content",
      "Conversion tracking (calls, forms, bookings)",
      "Monthly reporting",
    ],
  },
];

/* ===================================================
   PORTFOLIO
   Loaded from the database (/api/projects). The full,
   crawlable list is pre-rendered into /portfolio
   (scripts/prerender-portfolio.mjs).
   Tag a project "Sample" or "Concept" in the admin panel
   to label it as a sample / concept project.
=================================================== */

let portfolioData = [];

async function loadPortfolio() {
  try {
    const resp = await fetch("/api/projects");
    const json = await resp.json();
    if (json && json.success && Array.isArray(json.projects)) {
      portfolioData = json.projects;
    }
  } catch (err) {
    console.warn("Could not load projects:", err);
  }

  // The section always stays on the page (so /#portfolio works); without
  // projects it simply points to the portfolio page.
  if (!portfolioData.length) {
    document.getElementById("portfolio-grid").innerHTML = `
      <p class="col-span-full text-center body-muted">See our client projects on the <a href="/portfolio" class="footer-link">portfolio page</a>.</p>`;
    return;
  }
  renderPortfolioFilters();
  renderPortfolio();
}

function isConceptProject(item) {
  return (item.tags || []).some((t) => /^(sample|concept)$/i.test(String(t).trim()));
}

/* =================== RENDER FUNCTIONS =================== */

function renderWhy() {
  const grid = document.getElementById("why-grid");
  if (grid.childElementCount) return; // already pre-rendered into the HTML
  grid.innerHTML = whyData
    .map(
      (item, i) => `
    <div class="feature-card reveal-up" style="transition-delay: ${i * 0.1}s">
      <div class="card-icon">${icon(item.icon)}</div>
      <h3 class="font-display font-bold text-xl mb-3">${item.title}</h3>
      <p class="body-muted text-sm leading-relaxed">${item.description}</p>
    </div>
  `,
    )
    .join("");
}

function renderBenefits() {
  const grid = document.getElementById("benefits-grid");
  if (grid.childElementCount) return; // already pre-rendered into the HTML
  grid.innerHTML = benefitsData
    .map(
      (item, i) => `
    <div class="feature-card reveal-up" style="transition-delay: ${i * 0.1}s">
      <div class="card-icon">${icon(item.icon)}</div>
      <h3 class="font-display font-bold text-lg mb-2">${item.title}</h3>
      <p class="body-muted text-sm leading-relaxed">${item.description}</p>
    </div>
  `,
    )
    .join("");
}

function renderServices() {
  const grid = document.getElementById("services-grid");
  if (grid.childElementCount) return; // already pre-rendered into the HTML
  grid.innerHTML = serviceGroups
    .map((group) => {
      const items = servicesData
        .map((item, i) => ({ item, i }))
        .filter(({ item }) => item.group === group);
      // Services with their own page open the details modal ("Learn more").
      // The rest have no page yet, so their card says where it really goes:
      // the call-request form, with the service already chosen.
      const cards = items
        .map(({ item, i }, n) => {
          const hasPage = item.url.startsWith("/");
          const href = hasPage ? item.url : `/?service=${encodeURIComponent(item.title)}#book-meeting`;
          const click = hasPage ? `openServiceModal(${i}); return false;` : `preselectService(servicesData[${i}].title)`;
          const cta = hasPage ? "Learn more" : "Book a call about this";
          return `
        <a href="${href}" class="feature-card reveal-up" style="transition-delay: ${n * 0.08}s; cursor: pointer; color: inherit; text-decoration: none;" onclick="${click}">
          <div class="card-icon">${icon(item.icon)}</div>
          <h4 class="font-display font-bold text-lg mb-3">${item.title}</h4>
          <p class="body-muted text-sm leading-relaxed mb-4">${item.description}</p>
          <div class="inline-flex items-center gap-1 text-sm font-semibold" style="color: var(--accent)">
            ${cta} <span>→</span>
          </div>
        </a>`;
        })
        .join("");
      const cols = items.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3";
      return `
    <div class="service-group">
      <h3 class="service-group-title reveal-up">${group}</h3>
      <div class="grid sm:grid-cols-2 ${cols} gap-6">${cards}
      </div>
    </div>`;
    })
    .join("");
}

/* Cover dimensions, measured 2026-11-15: most covers are 1280x720; the
   described-ai and wordrig-admin covers are 1280x853. New covers should
   be uploaded at 1280x720. The attributes reserve the right space before
   the image loads (and satisfy the SEO tool's width/height check). */
function coverDims(coverUrl) {
  return /described-ai|wordrig-admin/.test(coverUrl || "")
    ? 'width="1280" height="853"'
    : 'width="1280" height="720"';
}

function renderPortfolio(filter = "all") {
  const grid = document.getElementById("portfolio-grid");

  if (!portfolioData.length) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-16">
        <p class="body-muted">No projects to show yet.</p>
      </div>`;
    return;
  }

  grid.innerHTML = portfolioData
    .map((item, i) => {
      const hidden = filter !== "all" && item.category !== filter ? "hidden" : "";
      const media = item.cover
        ? `<img src="${esc(item.cover)}" alt="${esc(item.title)}" class="portfolio-img" ${coverDims(item.cover)}
                loading="lazy" onerror="portfolioImgFallback(this)">`
        : `<div class="portfolio-img-placeholder overflow-hidden"><span>${icon("image")}</span></div>`;

      const tagList = item.tags || [];
      const tags = tagList.slice(0, 3).map((t) => `<span class="chip">${esc(t)}</span>`).join("");
      const more = tagList.length > 3 ? `<span class="chip">+${tagList.length - 3}</span>` : "";

      return `
    <div class="portfolio-card reveal-up ${hidden}"
         data-category="${esc(item.category)}"
         style="transition-delay: ${i * 0.08}s"
         onclick="openPortfolioModal(${i})">
      <div class="portfolio-media">
        ${media}
        ${item.featured ? '<span class="featured-badge">Featured</span>' : ""}
        ${isConceptProject(item) ? '<span class="concept-badge">Sample / concept project</span>' : ""}
      </div>
      <div class="p-5">
        <div class="flex items-center justify-between mb-2">
          <span class="chip">${esc(item.category)}</span>
        </div>
        <h3 class="font-display font-bold text-lg mb-1">${esc(item.title)}</h3>
        ${item.client ? `<p class="portfolio-client text-xs mb-2">Client: ${esc(item.client)}</p>` : ""}
        ${item.summary ? `<p class="body-muted text-sm leading-relaxed mb-3 clamp-2">${esc(item.summary)}</p>` : ""}
        <div class="flex flex-wrap gap-1.5">${tags}${more}</div>
      </div>
    </div>`;
    })
    .join("");
  observeReveal();
}

/* A cover image that fails to load falls back to the placeholder tile */
function portfolioImgFallback(img) {
  const box = document.createElement("div");
  box.className = "portfolio-img-placeholder overflow-hidden";
  box.innerHTML = `<span>${icon("image")}</span>`;
  img.replaceWith(box);
}

/* Escape anything coming from the database before it reaches innerHTML */
function esc(v) {
  return String(v == null ? "" : v)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderPortfolioFilters() {
  const categories = ["all", ...new Set(portfolioData.map((p) => p.category))];
  const filterContainer = document.getElementById("portfolio-filters");
  filterContainer.innerHTML = categories
    .map(
      (cat) => `
    <button class="filter-btn ${cat === "all" ? "active" : ""} px-5 py-2 rounded-full text-sm font-medium transition-all duration-300" data-filter="${esc(cat)}">
      ${esc(cat.charAt(0).toUpperCase() + cat.slice(1))}
    </button>
  `,
    )
    .join("");

  filterContainer.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterContainer
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      renderPortfolio(filter);
    });
  });
}

/* =================== MODALS =================== */

function openServiceModal(index) {
  const item = servicesData[index];
  document.getElementById("service-modal-content").innerHTML = `
    <div class="card-icon">${icon(item.icon)}</div>
    <h2 class="font-display font-extrabold text-2xl mb-4">${item.title}</h2>
    <p class="body-muted leading-relaxed mb-6">${item.description}</p>
    <h4 class="font-semibold text-sm mb-3" style="color:var(--accent)">WHAT'S INCLUDED</h4>
    <div class="flex flex-col">
      ${item.keypoints
        .map(
          (k) => `
        <div class="keypoint">
          <div class="keypoint-dot"></div>
          <span>${k}</span>
        </div>
      `,
        )
        .join("")}
    </div>
    <div class="flex flex-wrap items-center gap-4 mt-8">
      <a href="#book-meeting" class="btn-primary px-6 py-3 rounded-xl font-semibold text-sm inline-block transition-all duration-300 hover:scale-105" onclick="closeModal('service-modal'); preselectService(servicesData[${index}].title)">Request a Free Call →</a>
      ${item.url.startsWith("/") ? `<a href="${item.url}" class="text-sm font-semibold" style="color:var(--accent)">Read the full page →</a>` : ""}
    </div>
  `;
  openModal("service-modal");
}

function openPortfolioModal(index) {
  const item = portfolioData[index];
  if (!item) return;

  // ── Hero ──
  const hero = item.cover
    ? `<img src="${esc(item.cover)}" alt="${esc(item.title)}" class="case-hero-img" ${coverDims(item.cover)}
            onerror="caseHeroFallback(this)">`
    : `<div class="case-hero-placeholder"><span>${icon("image")}</span></div>`;

  // ── Meta strip: client and date ──
  const metaBits = [];
  if (item.client) {
    metaBits.push(`<div class="case-meta-item">
      <span class="case-meta-label">Client</span>
      <span class="case-meta-value">${esc(item.client)}</span>
    </div>`);
  }
  if (item.date) {
    metaBits.push(`<div class="case-meta-item">
      <span class="case-meta-label">Delivered</span>
      <span class="case-meta-value">${esc(formatProjectDate(item.date))}</span>
    </div>`);
  }
  const meta = metaBits.length ? `<div class="case-meta">${metaBits.join("")}</div>` : "";

  // ── Results ──
  const results = (item.results || []).filter((r) => r && (r.label || r.value));
  const resultsBlock = results.length
    ? `<div class="case-block">
         <h4 class="case-heading">Results</h4>
         <div class="case-results">
           ${results.map((r) => `
             <div class="case-result">
               <div class="case-result-value">${esc(r.value)}</div>
               <div class="case-result-label">${esc(r.label)}</div>
             </div>`).join("")}
         </div>
       </div>`
    : "";

  // ── Gallery ──
  const gallery = (item.gallery || []).filter(Boolean);
  const galleryBlock = gallery.length
    ? `<div class="case-block">
         <h4 class="case-heading">Gallery</h4>
         <div class="case-gallery">
           ${gallery.map((g, gi) => `
             <img src="${esc(g)}" alt="${esc(item.title)} image ${gi + 1}" loading="lazy"
                  class="case-gallery-img" data-full="${esc(g)}">`).join("")}
         </div>
       </div>`
    : "";

  // ── Tags ──
  const tags = (item.tags || []).length
    ? `<div class="case-block">
         <h4 class="case-heading">What we did</h4>
         <div class="flex flex-wrap gap-2">
           ${item.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}
         </div>
       </div>`
    : "";

  // ── Actions: live link (if any) + book a meeting ──
  const liveBtn = /^https?:\/\//i.test(item.liveUrl || "")
    ? `<a href="${esc(item.liveUrl)}" target="_blank" rel="noopener noreferrer"
          class="btn-primary px-6 py-3 rounded-xl font-semibold text-sm inline-flex items-center gap-2 transition-all duration-300 hover:scale-105">
         View Live Project <span aria-hidden="true">&#8599;</span>
       </a>`
    : "";

  const bookBtn = `
    <button type="button" id="case-book-btn"
            class="btn-outline px-6 py-3 rounded-xl font-semibold text-sm inline-flex items-center gap-2 transition-all duration-300 hover:scale-105">
      Request a Call <span aria-hidden="true">&#8594;</span>
    </button>`;

  document.getElementById("portfolio-modal-content").innerHTML = `
    <div class="case-hero">${hero}</div>

    <div class="flex flex-wrap items-center gap-2 mb-3">
      <span class="chip">${esc(item.category)}</span>
      ${item.featured ? '<span class="chip chip-featured">Featured</span>' : ""}
      ${isConceptProject(item) ? '<span class="chip">Sample / concept project</span>' : ""}
    </div>

    <h2 class="font-display font-extrabold text-2xl mb-3">${esc(item.title)}</h2>
    ${item.summary ? `<p class="case-summary">${esc(item.summary)}</p>` : ""}

    ${meta}

    ${item.description ? `
      <div class="case-block">
        <h4 class="case-heading">About this project</h4>
        <p class="body-muted leading-relaxed whitespace-pre-line">${esc(item.description)}</p>
      </div>` : ""}

    ${resultsBlock}
    ${galleryBlock}
    ${tags}

    <div class="case-actions">${liveBtn}${bookBtn}</div>
  `;

  // Wire the buttons here rather than with inline handlers, so titles
  // containing quotes or backslashes cannot break out of an attribute.
  const bookEl = document.getElementById("case-book-btn");
  if (bookEl) {
    bookEl.addEventListener("click", () => bookFromProject(item.title, item.category));
  }
  document.querySelectorAll("#portfolio-modal-content .case-gallery-img").forEach((img) => {
    img.addEventListener("click", () => openLightbox(img.dataset.full));
  });

  openModal("portfolio-modal");
}

function caseHeroFallback(img) {
  const box = document.createElement("div");
  box.className = "case-hero-placeholder";
  box.innerHTML = `<span>${icon("image")}</span>`;
  img.replaceWith(box);
}

function formatProjectDate(v) {
  const d = new Date(v);
  if (isNaN(d.getTime())) return v;
  return d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

/* Close the project, then jump to the booking form with the
   service prefilled so the enquiry arrives with context. */
function bookFromProject(title, category) {
  closeModal("portfolio-modal");

  // Prefill the message so the enquiry arrives with context
  const note = document.getElementById("book-message");
  if (note && !note.value.trim()) {
    note.value = `I'd like to discuss a project similar to "${title}".`;
  }

  // Match the project's category to a service in the dropdown, when one fits
  const select = document.getElementById("book-service");
  if (select && !select.value && category) {
    const wanted = String(category).toLowerCase();
    const option = [...select.options].find(
      (o) => o.value && o.value.toLowerCase().includes(wanted)
    );
    if (option) select.value = option.value;
  }

  setTimeout(() => {
    const section = document.getElementById("book-meeting");
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 260);
}

/* Full-size view of a gallery image */
function openLightbox(src) {
  const existing = document.getElementById("case-lightbox");
  if (existing) existing.remove();

  const box = document.createElement("div");
  box.id = "case-lightbox";
  box.className = "case-lightbox";
  const closeBtn = document.createElement("button");
  closeBtn.className = "case-lightbox-close";
  closeBtn.setAttribute("aria-label", "Close image");
  closeBtn.innerHTML = "&#10005;";

  const full = document.createElement("img");
  full.src = src;
  full.alt = "";

  box.append(closeBtn, full);

  const close = () => box.remove();
  box.addEventListener("click", (e) => { if (e.target !== full) close(); });
  document.addEventListener("keydown", function onEsc(e) {
    if (e.key === "Escape") { close(); document.removeEventListener("keydown", onEsc); }
  });

  document.body.appendChild(box);
  requestAnimationFrame(() => box.classList.add("open"));
}

function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  const card = modal.querySelector(".modal-card");
  if (card) {
    card.scrollTop = 0;
    updateModalFade(card);
    if (!card.dataset.fadeWired) {
      card.dataset.fadeWired = "1";
      card.addEventListener("scroll", () => updateModalFade(card), { passive: true });
    }
    // The content (and its images) is rebuilt on every open
    card.querySelectorAll("img").forEach((img) => {
      if (!img.complete) img.addEventListener("load", () => updateModalFade(card), { once: true });
    });
  }
}

/* Bottom fade while there is more content below (the scrollbar is hidden) */
function updateModalFade(card) {
  requestAnimationFrame(() => {
    card.classList.toggle("has-more", card.scrollHeight - card.scrollTop - card.clientHeight > 8);
  });
}

function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

/* =================== THEME TOGGLE =================== */
function initTheme() {
  const body = document.body;
  const btn = document.getElementById("theme-toggle");
  const sun = document.getElementById("icon-sun");
  const moon = document.getElementById("icon-moon");

  const saved = localStorage.getItem("theme") || "light";
  applyTheme(saved);

  btn.addEventListener("click", () => {
    const current = body.classList.contains("dark-mode") ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("theme", next);
  });

  function applyTheme(theme) {
    if (theme === "dark") {
      body.classList.remove("light-mode");
      body.classList.add("dark-mode");
      sun.classList.remove("hidden");
      moon.classList.add("hidden");
    } else {
      body.classList.remove("dark-mode");
      body.classList.add("light-mode");
      sun.classList.add("hidden");
      moon.classList.remove("hidden");
    }
  }
}

/* =================== NAVBAR =================== */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = mobileMenu.querySelectorAll("a");
  let isMenuOpen = false;

  // Scroll shadow + active link, at most once per frame. Layout is read
  // first and classes written after, so the browser never has to redo
  // layout in the middle of the handler (a "forced reflow").
  let scrollQueued = false;
  window.addEventListener("scroll", () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      scrollQueued = false;
      const scrolled = window.scrollY > 20;
      const current = activeSection();
      navbar.classList.toggle("scrolled", scrolled);
      setActiveNav(current);
    });
  }, { passive: true });

  // Hamburger toggle
  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    isMenuOpen ? closeMobileMenu() : openMobileMenu();
  });

  // Close on any menu link click
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => closeMobileMenu());
  });

  // Close modal bg clicks
  document
    .getElementById("service-modal-bg")
    .addEventListener("click", () => closeModal("service-modal"));
  document
    .getElementById("portfolio-modal-bg")
    .addEventListener("click", () => closeModal("portfolio-modal"));
  document
    .getElementById("service-modal-close")
    .addEventListener("click", () => closeModal("service-modal"));
  document
    .getElementById("portfolio-modal-close")
    .addEventListener("click", () => closeModal("portfolio-modal"));

  // ESC key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal("service-modal");
      closeModal("portfolio-modal");
      if (isMenuOpen) closeMobileMenu();
    }
  });

  function openMobileMenu() {
    isMenuOpen = true;
    mobileMenu.classList.add("open");
    menuToggle.classList.add("menu-open");
    document.body.classList.add("menu-open");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    isMenuOpen = false;
    mobileMenu.classList.remove("open");
    menuToggle.classList.remove("menu-open");
    document.body.classList.remove("menu-open");
    document.body.style.overflow = "";
  }
}

/* =================== ACTIVE NAV =================== */
// Reads layout only: the last section whose top has passed the navbar
function activeSection() {
  const sections = ["hero", "about", "services", "portfolio", "faq", "contact"];
  let current = "";
  sections.forEach((id) => {
    const section = document.getElementById(id);
    // A hidden section (portfolio with no projects) reports top 0, so skip it
    if (section && !section.hidden && section.getBoundingClientRect().top <= 100) current = id;
  });
  return current;
}

// Writes only
function setActiveNav(current) {
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.section === current);
  });
}

/* =================== REVEAL ON SCROLL =================== */
function observeReveal() {
  const elements = document.querySelectorAll(".reveal-up");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
  );

  elements.forEach((el) => observer.observe(el));
}

/* =================== CONFIG =================== */
// Admin WhatsApp number (with country code, no + sign)
const ADMIN_WHATSAPP = "923157558885";

// Email API endpoint (serverless function, same on Netlify and Vercel)
const MAIL_API = "/api/send";

/* =================== SPAM PROTECTION (Cloudflare Turnstile) =================== */
// Turnstile is heavy (most of the page's JavaScript time on a phone), so it
// is only loaded when a form is about to be used, not with the page.
const turnstileWidgets = {};
let turnstileRequested = false;

function loadTurnstile() {
  if (turnstileRequested || !(window.NEXYRA_CONFIG || {}).TURNSTILE_SITE_KEY) return;
  turnstileRequested = true;
  const s = document.createElement("script");
  s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=nxTurnstileReady";
  s.async = true;
  document.head.appendChild(s);
}

function initTurnstileLoader() {
  const forms = document.querySelectorAll("#book-meeting, #contact");
  // Someone typing in a form needs it right away
  forms.forEach((f) => f.addEventListener("focusin", loadTurnstile, { once: true }));
  if (!("IntersectionObserver" in window)) return loadTurnstile();
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect();
      loadTurnstile();
    }
  }, { rootMargin: "800px 0px" });
  forms.forEach((f) => io.observe(f));
}

// The Turnstile script calls this once it has loaded

window.nxTurnstileReady = function () {
  const key = (window.NEXYRA_CONFIG || {}).TURNSTILE_SITE_KEY;
  if (!key || !window.turnstile) return;
  document.querySelectorAll(".form-turnstile").forEach((el) => {
    turnstileWidgets[el.dataset.form] = window.turnstile.render(el, {
      sitekey: key,
      theme: document.body.classList.contains("dark-mode") ? "dark" : "light",
    });
  });
};

function turnstileToken(formType) {
  const id = turnstileWidgets[formType];
  return id !== undefined && window.turnstile ? window.turnstile.getResponse(id) || "" : "";
}

function resetTurnstile(formType) {
  const id = turnstileWidgets[formType];
  if (id !== undefined && window.turnstile) window.turnstile.reset(id);
}

/* =================== FORM SUBMISSION =================== */
// Sends a call-request / quote / contact form. Only a confirmed success from
// the server moves on to the thank-you page. Any failure keeps the visitor on
// the form with everything they typed, a message, and a WhatsApp fallback.

// One id per filled-in form. The server answers a repeat of the same id as
// "already done" without emailing twice (double clicks, retries after a
// slow network). A fresh id is made after each successful send.
const requestIds = {};
function requestIdFor(type) {
  if (!requestIds[type]) {
    requestIds[type] = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  }
  return requestIds[type];
}

// A page restored from the back/forward cache must not reuse an id that was
// already sent, or a genuine second request would be swallowed as a repeat.
window.addEventListener("pageshow", (e) => {
  if (e.persisted) Object.keys(requestIds).forEach((k) => delete requestIds[k]);
  document.querySelectorAll("#booking-form, #contact-form").forEach((f) => {
    const btn = f.querySelector('button[type="submit"]');
    if (btn && btn.dataset.idle) { btn.disabled = false; btn.innerHTML = btn.dataset.idle; }
  });
});

const inFlight = {};

async function submitLead(form, type, payload, whatsappURL, details) {
  const btn = form.querySelector('button[type="submit"]');
  const errorEl = form.querySelector(".form-error");
  if (!btn.dataset.idle) btn.dataset.idle = btn.innerHTML;
  const formKey = form.id;
  if (inFlight[formKey]) return; // a second click while the first is sending

  function showError(msg, withWhatsApp) {
    errorEl.textContent = msg;
    if (withWhatsApp) {
      const a = document.createElement("a");
      a.href = whatsappURL;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "send your details on WhatsApp";
      errorEl.append(" You can also ", a, ".");
    }
    errorEl.hidden = false;
    errorEl.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function idle() {
    inFlight[formKey] = false;
    btn.disabled = false;
    btn.removeAttribute("aria-busy");
    btn.innerHTML = btn.dataset.idle;
  }
  errorEl.hidden = true;

  const token = turnstileToken(formKey === "booking-form" ? "booking" : "contact");
  const needsCheck = !!(window.NEXYRA_CONFIG || {}).TURNSTILE_SITE_KEY;
  if (needsCheck && !token) {
    // Covers a very quick submit before the check has finished loading
    loadTurnstile();
    showError("Please complete the security check above the button, then try again.");
    return;
  }

  inFlight[formKey] = true;
  btn.disabled = true;
  btn.setAttribute("aria-busy", "true");
  btn.innerHTML = '<i class="bi bi-hourglass-split mr-2" aria-hidden="true"></i> Sending...';

  let res = null;
  let status = 0;
  try {
    const resp = await fetch(MAIL_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        type,
        consent: form.consent.checked,
        turnstileToken: token,
        requestId: requestIdFor(type),
        attribution: readAttribution(),
      }),
    });
    status = resp.status;
    res = await resp.json().catch(() => null);
  } catch (err) {
    console.warn("Send failed:", err);
  }

  if (res && res.success) {
    delete requestIds[type];
    try {
      sessionStorage.setItem(
        "nx-thanks",
        JSON.stringify({ type, ...details, whatsappURL, eventId: `${type}-${Date.now()}` })
      );
    } catch (e) { /* the thank-you page falls back to a generic message */ }
    location.href = "/thank-you";
    return;
  }

  // Failure: the visitor's input stays exactly as it was.
  idle();
  resetTurnstile(formKey === "booking-form" ? "booking" : "contact"); // a token works once
  if (res && (res.code === "captcha" || res.code === "consent")) {
    showError(res.error);
  } else if (res && res.code === "time") {
    refreshTimeOptions();
    showError(res.error);
    document.getElementById("book-time").focus();
  } else if (status === 429 && res) {
    showError(res.error, true);
  } else if (status === 400 && res && res.error) {
    showError(res.error);
  } else {
    showError("We couldn't send this just now. Your details are still in the form, so please press the button again in a moment.", true);
  }
}

/* =================== CALL REQUEST FORM =================== */
// There is no live calendar behind this form: the visitor sends a preferred
// time in their own timezone, and the team confirms a slot by email. The
// time is checked here and again on the server (assets/js/booking-time.js).

function T() { return window.NxTime; }

function handleBooking(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const phone = form.phone.value.trim();
  const company = form.company.value.trim();
  const service = form.service.value;
  const date = form.date.value;
  const time = form.time.value;
  const timezone = form.timezone.value;
  const message = form.message.value.trim();
  const errorEl = form.querySelector(".form-error");

  if (!T()) {
    errorEl.textContent = "The form is still loading. Please try again in a second.";
    errorEl.hidden = false;
    return;
  }
  const when = T().checkRequestedTime({ date, time, timezone });
  if (!when.ok) {
    refreshTimeOptions();
    errorEl.textContent = when.error;
    errorEl.hidden = false;
    document.getElementById(when.code === "timezone" ? "book-tz" : "book-time").focus();
    return;
  }

  const whatsappMsg =
    `*Call request*\n\n` +
    `*Name:* ${name}\n` +
    `*Email:* ${email}\n` +
    (phone ? `*Phone:* ${phone}\n` : "") +
    (company ? `*Company:* ${company}\n` : "") +
    `*Service:* ${service}\n` +
    `*Preferred time:* ${when.visitorLabel} (${timezone})\n` +
    `*Team time:* ${when.teamLabel}\n` +
    (message ? `*Details:* ${message}` : "");

  const whatsappURL = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(whatsappMsg)}`;

  submitLead(
    form,
    "booking",
    { name, email, phone, company, service, date, time, timezone, message },
    whatsappURL,
    { name, email, when: when.visitorLabel, timezone }
  );
}

function timeLabel(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

// Rebuilds the date minimum and the time list for the chosen zone:
// "today" is the visitor's today, and times already past are left out.
function refreshTimeOptions() {
  const nx = T();
  const dateEl = document.getElementById("book-date");
  const timeEl = document.getElementById("book-time");
  const tzEl = document.getElementById("book-tz");
  if (!nx || !dateEl || !timeEl || !tzEl) return;
  const zone = tzEl.value;
  const today = nx.todayIn(zone);
  // If nothing is left today (late evening), the earliest date is tomorrow
  const firstDay = nx.availablePreferredTimes(today, zone).length ? today : nx.addDays(today, 1);
  dateEl.min = firstDay;
  dateEl.max = nx.addDays(today, nx.MAX_DAYS_AHEAD - 1);
  if (dateEl.value && dateEl.value < firstDay) dateEl.value = "";

  const previous = timeEl.value;
  const times = dateEl.value ? nx.availablePreferredTimes(dateEl.value, zone) : nx.PREFERRED_TIMES;
  timeEl.innerHTML = "";
  const placeholder = new Option(dateEl.value && !times.length ? "No times left on this date" : "Select a preferred time", "");
  placeholder.disabled = true;
  timeEl.add(placeholder);
  times.forEach((t) => timeEl.add(new Option(timeLabel(t), t)));
  timeEl.value = times.includes(previous) ? previous : "";
  updateTimeHint();
}

function updateTimeHint() {
  const nx = T();
  const hint = document.getElementById("book-tz-hint");
  if (!nx || !hint) return;
  const zone = document.getElementById("book-tz").value;
  const date = document.getElementById("book-date").value;
  const time = document.getElementById("book-time").value;
  const abbr = new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "short" })
    .formatToParts(new Date()).find((p) => p.type === "timeZoneName");
  let text = `Times are shown in ${zone.replace(/_/g, " ")}${abbr ? ` (${abbr.value})` : ""}. This is a preferred time: we confirm the slot by email.`;
  if (date && time) {
    const when = nx.checkRequestedTime({ date, time, timezone: zone });
    if (when.ok) {
      text = `You picked ${when.visitorLabel}. For our team in Pakistan that is ${when.teamLabel}.`;
      if (when.ambiguous) text += " (The clocks change that night; we read it as the first of the two.)";
      text += when.inTeamHours
        ? " We will confirm it by email."
        : " That is outside our usual hours (Mon–Sat, 9 AM–6 PM PKT), so we may suggest the nearest time.";
    } else {
      text = when.error;
    }
  }
  hint.textContent = text;
}

function fillTimezones() {
  const nx = T();
  const select = document.getElementById("book-tz");
  if (!nx || !select) return;
  const detected = nx.detectTimeZone();
  const zones = nx.allTimeZones();
  if (detected && !zones.includes(detected)) zones.unshift(detected);
  select.innerHTML = "";
  const common = document.createElement("optgroup");
  common.label = "Common";
  const all = document.createElement("optgroup");
  all.label = "All timezones";
  zones.forEach((z) => {
    const group = nx.COMMON_ZONES.includes(z) ? common : all;
    group.appendChild(new Option(z.replace(/_/g, " "), z));
  });
  select.append(common, all);
  select.value = detected || "America/New_York";
}

function initCallRequest() {
  const form = document.getElementById("booking-form");
  if (!form) return;
  const start = () => {
    if (form.dataset.timeReady) return;
    form.dataset.timeReady = "1";
    fillTimezones();
    refreshTimeOptions();
    document.getElementById("book-tz").addEventListener("change", refreshTimeOptions);
    document.getElementById("book-date").addEventListener("change", refreshTimeOptions);
    document.getElementById("book-time").addEventListener("change", updateTimeHint);
    // A page left open past midnight or for hours: refresh on return
    document.addEventListener("visibilitychange", () => { if (!document.hidden) refreshTimeOptions(); });
  };
  if (T()) start();
  else window.addEventListener("nxtime-ready", start, { once: true });
}

/* Pick a service in the call-request dropdown, e.g. from a service card or
   a link like /?service=Business%20Automation#book-meeting */
function preselectService(title) {
  const select = document.getElementById("book-service");
  if (!select || !title) return;
  const option = [...select.options].find((o) => o.value === title);
  if (option) select.value = option.value;
}

/* =================== QUOTE / CONTACT FORM =================== */
// The contact form doubles as the quote form: links to #quote (or
// /?lead=quote#contact) open it with "Get a Quote" already chosen.
function openQuoteForm() {
  const subject = document.getElementById("contact-subject");
  if (subject) subject.value = "Get a Quote";
  const section = document.getElementById("contact");
  if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
  const name = document.getElementById("contact-name");
  if (name) setTimeout(() => name.focus({ preventScroll: true }), 400);
}

function initQuoteLinks() {
  document.querySelectorAll('a[href="#quote"], a[data-quote]').forEach((a) =>
    a.addEventListener("click", (e) => { e.preventDefault(); history.replaceState(null, "", "#contact"); openQuoteForm(); })
  );
  const params = new URLSearchParams(location.search);
  if (params.get("lead") === "quote" || location.hash === "#quote") openQuoteForm();
}

function handleContact(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const phone = form.phone.value.trim();
  const subject = form.subject.value;
  const message = form.message.value.trim();
  const type = subject === "Get a Quote" ? "quote" : "contact";

  const whatsappMsg =
    `*${type === "quote" ? "Quote request" : "New contact message"}*\n\n` +
    `*Name:* ${name}\n` +
    `*Email:* ${email}\n` +
    (phone ? `*Phone:* ${phone}\n` : "") +
    `*Subject:* ${subject}\n` +
    `*Message:* ${message}`;

  const whatsappURL = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(whatsappMsg)}`;

  submitLead(form, type, { name, email, phone, subject, message }, whatsappURL, { name, email });
}

/* Campaign attribution from site-config.js: the saved copy (with analytics
   consent), or this page's own when the visitor lands and sends right away */
function readAttribution() {
  try {
    const saved = sessionStorage.getItem("nx-attribution");
    if (saved) return JSON.parse(saved);
  } catch (e) { /* storage blocked */ }
  return window.__nxPendingAttribution || {};
}

/* =================== INIT =================== */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderWhy();
  renderBenefits();
  renderServices();
  loadPortfolio();   // fetches projects, then shows the section if there are any
  initNavbar();
  initCallRequest();
  initQuoteLinks();
  preselectService(new URLSearchParams(location.search).get("service"));
  initTurnstileLoader();
  observeReveal();
});
