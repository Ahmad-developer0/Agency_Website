/* ============================================
   Site-wide settings for the browser.
   Both values are public by design, so they live here
   rather than in environment variables.
============================================ */

window.NEXYRA_CONFIG = {
  // Google Analytics 4 "Measurement ID" (Admin → Data streams → Web).
  // Looks like "G-ABC123XYZ". Leave empty to turn analytics off.
  GA_MEASUREMENT_ID: "G-VSJ4BX2192",

  // Cloudflare Turnstile "Site Key" (Cloudflare dashboard → Turnstile).
  // Set the matching TURNSTILE_SECRET_KEY on the server too: without it the
  // server skips the check. On localhost, Cloudflare's always-pass test key
  // is used.
  TURNSTILE_SITE_KEY: location.hostname === "localhost" ? "1x00000000000000000000AA" : "0x4AAAAAAFuYa5TP9hVmVb1h",
};

/* ============================================
   Footer copyright year.
   The HTML carries the year as well, so it is already
   correct before this runs and stays correct without JS.
   This only saves the yearly edit on every page.
============================================ */
(function () {
  function setYear() {
    const year = new Date().getFullYear();
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = year;
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setYear);
  } else {
    setYear();
  }
})();

/* ============================================
   Campaign attribution for enquiries.
   Reads the UTM tags, ad click ids, referring site and landing page
   on the first page of a visit. They are kept in page memory and only
   saved to sessionStorage (this tab, gone when it closes) once the
   visitor has accepted analytics cookies: consent.js saves the pending
   copy on "Accept" and deletes it on "Reject". The call-request and
   quote forms send it with the enquiry so the team can see which
   campaign a lead came from. Nothing here identifies a person.
============================================ */
(function () {
  const KEY = "nx-attribution";
  try {
    if (sessionStorage.getItem(KEY)) return; // first touch wins
    const params = new URLSearchParams(location.search);
    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "msclkid"];
    const data = {};
    keys.forEach((k) => { const v = params.get(k); if (v) data[k] = v.slice(0, 200); });
    try {
      const r = document.referrer ? new URL(document.referrer) : null;
      if (r && r.hostname !== location.hostname) data.referrer = r.hostname;
    } catch (e) { /* no referrer */ }
    data.landing_page = location.pathname;

    window.__nxPendingAttribution = data;
    let consent = null;
    try { consent = JSON.parse(localStorage.getItem("cookie-consent") || "null"); } catch (e) {}
    if (consent && consent.analytics) sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch (e) { /* storage blocked: enquiries simply arrive without a source */ }
})();

/* ============================================
   Menus built on <details> (homepage "Booking Systems", inner-page
   "Menu") close on a click outside, a link click or Escape.
============================================ */
(function () {
  const SEL = "details.nav-dropdown[open], details.site-menu[open]";
  document.addEventListener("click", (e) => {
    document.querySelectorAll(SEL).forEach((d) => {
      if (!d.contains(e.target) || e.target.closest("a")) d.open = false;
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    document.querySelectorAll(SEL).forEach((d) => {
      d.open = false;
      const s = d.querySelector("summary");
      if (s && d.contains(document.activeElement)) s.focus();
    });
  });
})();
