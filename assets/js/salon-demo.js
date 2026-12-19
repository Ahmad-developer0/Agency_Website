/* ============================================
   Salon booking demo (/salon-booking-demo)

   A sample of what a salon's clients see when they book:
   service → stylist → day and free slot → details → confirmation.

   Everything here is made up and stays in this page. The demo makes
   no network requests and stores nothing: no booking, payment, email,
   text or calendar entry is ever created.
============================================ */
(function () {
  const root = document.getElementById("salon-demo");
  if (!root) return;

  /* ── Sample data (fictional salon) ── */
  const SERVICES = [
    { id: "womens-cut", name: "Women's cut & style", mins: 60, price: 65 },
    { id: "mens-cut", name: "Men's cut", mins: 30, price: 35 },
    { id: "beard", name: "Beard trim & line-up", mins: 20, price: 20 },
    { id: "roots", name: "Root color touch-up", mins: 90, price: 95 },
    { id: "balayage", name: "Balayage", mins: 180, price: 220, deposit: 50 },
    { id: "blowdry", name: "Blow-dry", mins: 45, price: 45 },
  ];
  const STAFF = [
    { id: "alex", name: "Alex", role: "Senior stylist", does: ["womens-cut", "mens-cut", "roots", "blowdry"] },
    { id: "jordan", name: "Jordan", role: "Barber", does: ["mens-cut", "beard"] },
    { id: "sam", name: "Sam", role: "Color specialist", does: ["roots", "balayage", "blowdry", "womens-cut"] },
  ];
  const OPEN_DAYS = [2, 3, 4, 5, 6]; // Tue–Sat
  const OPEN = 9 * 60;
  const CLOSE = 18 * 60;
  const STEP_MINS = 15;
  const BUFFER = 10; // clean-up between clients

  /* Existing appointments, the same every time for a given day and stylist,
     so some slots show as taken. */
  function seeded(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
  }
  function busyBlocks(dayKey, staffId) {
    const rnd = seeded(dayKey + staffId);
    const blocks = [];
    for (let t = OPEN; t < CLOSE; t += 60) {
      if (rnd() < 0.38) blocks.push([t, t + (rnd() < 0.5 ? 45 : 90)]);
    }
    blocks.push([13 * 60, 13 * 60 + 30]); // lunch
    return blocks;
  }

  function fmtTime(mins) {
    const h = Math.floor(mins / 60), m = mins % 60;
    return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
  }
  function dayKey(d) { return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
  function fmtDay(d) { return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); }

  function freeSlots(day, staffId, service) {
    const now = new Date();
    const isToday = dayKey(day) === dayKey(now);
    const nowMins = now.getHours() * 60 + now.getMinutes();
    const busy = busyBlocks(dayKey(day), staffId);
    const slots = [];
    for (let t = OPEN; t + service.mins <= CLOSE; t += STEP_MINS) {
      const end = t + service.mins + BUFFER;
      const clash = busy.some(([a, b]) => t < b + BUFFER && end > a);
      const past = isToday && t <= nowMins + 30;
      slots.push({ start: t, free: !clash && !past });
    }
    return slots;
  }

  /* ── State and rendering ── */
  const state = { step: 0, service: null, staff: null, day: null, slot: null, firstName: "" };
  const STEPS = ["Service", "Stylist", "Time", "Details", "Confirmed"];
  const stepsEl = root.querySelector("[data-steps]");
  const panel = root.querySelector("[data-panel]");
  const live = root.querySelector("[data-live]");

  function staffFor(service) { return STAFF.filter((s) => s.does.includes(service.id)); }
  function anyFree(day, service) { return staffFor(service).some((st) => freeSlots(day, st.id, service).some((s) => s.free)); }

  function days() {
    const out = [];
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    for (let i = 0; out.length < 8 && i < 21; i++) {
      const day = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
      if (OPEN_DAYS.includes(day.getDay())) out.push(day);
    }
    return out;
  }

  function el(tag, attrs, ...children) {
    const e = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (k === "on") Object.entries(v).forEach(([ev, fn]) => e.addEventListener(ev, fn));
      else if (v !== false && v != null) e.setAttribute(k, v === true ? "" : v);
    });
    children.flat().forEach((c) => e.append(c && c.nodeType ? c : document.createTextNode(String(c))));
    return e;
  }

  function heading(text) {
    const h = el("h2", { class: "demo-heading", tabindex: "-1" }, text);
    return h;
  }

  function navButtons({ back = true, next, nextLabel = "Continue", nextDisabled = false }) {
    return el("div", { class: "demo-nav" },
      back ? el("button", { type: "button", class: "btn-ghost px-5 py-2.5 rounded-xl font-semibold text-sm", on: { click: () => go(state.step - 1) } }, "Back") : el("span", {}),
      next ? el("button", { type: "button", class: "btn-primary px-6 py-2.5 rounded-xl font-semibold text-sm", disabled: nextDisabled, on: { click: next } }, nextLabel) : el("span", {})
    );
  }

  function render() {
    stepsEl.innerHTML = "";
    STEPS.forEach((name, i) => {
      stepsEl.append(el("li", { "aria-current": i === state.step ? "step" : false, class: i < state.step ? "done" : false }, `${i + 1}. ${name}`));
    });
    panel.innerHTML = "";
    [renderService, renderStaff, renderTime, renderDetails, renderDone][state.step]();
  }

  function go(step) {
    state.step = Math.max(0, Math.min(4, step));
    render();
    live.textContent = `Step ${state.step + 1} of 5: ${STEPS[state.step]}`;
    const h = panel.querySelector(".demo-heading");
    if (h) h.focus();
  }

  function renderService() {
    panel.append(heading("Choose a service"));
    const list = el("div", { class: "demo-options", role: "group", "aria-label": "Services" });
    SERVICES.forEach((s) => {
      list.append(el("button", {
        type: "button", class: "demo-option", "aria-pressed": state.service === s ? "true" : "false",
        on: { click: () => { state.service = s; state.staff = null; state.day = null; state.slot = null; go(1); } },
      }, el("strong", {}, s.name), el("span", {}, `${s.mins} min · $${s.price}${s.deposit ? ` · $${s.deposit} deposit` : ""}`)));
    });
    panel.append(list, navButtons({ back: false }));
  }

  function renderStaff() {
    panel.append(heading(`Who would you like for your ${state.service.name.toLowerCase()}?`));
    const list = el("div", { class: "demo-options", role: "group", "aria-label": "Stylists" });
    const pick = (st) => { state.staff = st; state.day = null; state.slot = null; go(2); };
    list.append(el("button", { type: "button", class: "demo-option", "aria-pressed": state.staff === "any" ? "true" : "false", on: { click: () => pick("any") } },
      el("strong", {}, "Anyone available"), el("span", {}, "Shows the most free times")));
    staffFor(state.service).forEach((st) => {
      list.append(el("button", { type: "button", class: "demo-option", "aria-pressed": state.staff === st ? "true" : "false", on: { click: () => pick(st) } },
        el("strong", {}, st.name), el("span", {}, st.role)));
    });
    panel.append(list, navButtons({}));
  }

  function slotsFor(day) {
    // "Anyone": a start time is free if at least one qualified stylist is free
    const people = state.staff === "any" ? staffFor(state.service) : [state.staff];
    const merged = new Map();
    people.forEach((st) => freeSlots(day, st.id, state.service).forEach((s) => {
      const cur = merged.get(s.start);
      if (!cur || (!cur.free && s.free)) merged.set(s.start, { start: s.start, free: s.free, staff: s.free ? st : null });
    }));
    return [...merged.values()].sort((a, b) => a.start - b.start);
  }

  function renderTime() {
    panel.append(heading("Pick a day and a free time"));
    panel.append(el("p", { class: "body-muted text-sm mb-3" }, "Times are in your local time. Crossed-out times are already booked in this sample calendar."));
    const daysEl = el("div", { class: "demo-days mb-4", role: "group", "aria-label": "Days" });
    const list = days();
    if (!state.day) state.day = list.find((d) => anyFree(d, state.service)) || list[0];
    list.forEach((d) => {
      daysEl.append(el("button", {
        type: "button", class: "demo-chip", "aria-pressed": dayKey(d) === dayKey(state.day) ? "true" : "false",
        on: { click: () => { state.day = d; state.slot = null; render(); panel.querySelector('.demo-days [aria-pressed="true"]').focus(); } },
      }, fmtDay(d)));
    });
    panel.append(daysEl);

    const slots = slotsFor(state.day);
    const slotsEl = el("div", { class: "demo-slots", role: "group", "aria-label": `Times on ${fmtDay(state.day)}` });
    const free = slots.filter((s) => s.free);
    if (!free.length) {
      slotsEl.append(el("p", { class: "body-muted text-sm" }, "Fully booked on this day. Try another day."));
    }
    slots.filter((s) => s.start % 30 === 0 || s.free).forEach((s) => {
      slotsEl.append(el("button", {
        type: "button", class: "demo-chip", disabled: !s.free,
        "aria-pressed": state.slot && state.slot.start === s.start ? "true" : "false",
        "aria-label": `${fmtTime(s.start)}${s.free ? "" : ", booked"}`,
        on: { click: () => { state.slot = s; go(3); } },
      }, fmtTime(s.start)));
    });
    panel.append(slotsEl, navButtons({}));
  }

  function summary() {
    const stylist = state.staff === "any" ? state.slot.staff : state.staff;
    const s = state.service;
    return el("dl", { class: "demo-summary" },
      el("dt", {}, "Service"), el("dd", {}, `${s.name} (${s.mins} min, $${s.price})`),
      el("dt", {}, "With"), el("dd", {}, `${stylist.name}${state.staff === "any" ? " (first available)" : ""}`),
      el("dt", {}, "When"), el("dd", {}, `${fmtDay(state.day)}, ${fmtTime(state.slot.start)} – ${fmtTime(state.slot.start + s.mins)}`),
      ...(s.deposit ? [el("dt", {}, "Deposit"), el("dd", {}, `$${s.deposit} to hold the slot (in a real setup, taken by card at booking; not charged in this demo)`)] : []));
  }

  function renderDetails() {
    panel.append(heading("Your details"));
    panel.append(summary());
    const id = "demo-first-name";
    const input = el("input", { id, type: "text", class: "booking-input rounded-xl px-4 py-3 text-sm w-full", autocomplete: "off", value: state.firstName, placeholder: "e.g. Jamie" });
    input.addEventListener("input", () => { state.firstName = input.value.slice(0, 40); });
    panel.append(el("div", { class: "flex flex-col gap-1.5 mt-4" },
      el("label", { for: id, class: "text-sm font-semibold" }, "First name (optional, demo only)"),
      input,
      el("p", { class: "text-xs body-muted" }, "Not sent or saved anywhere. A real booking page would also ask for a phone number for the reminder text.")));
    panel.append(navButtons({ next: () => go(4), nextLabel: state.service.deposit ? "Confirm (demo deposit)" : "Confirm booking" }));
  }

  function renderDone() {
    const name = state.firstName.trim();
    panel.append(heading(`${name ? `Thanks, ${name}. ` : ""}You're booked (in the demo)`));
    panel.append(summary());
    panel.append(el("p", { class: "body-muted text-sm mt-4" },
      "In a real setup, the client now gets a confirmation email, a reminder text the day before with a one-tap reschedule link, and the appointment appears on the stylist's calendar. ",
      el("strong", {}, "This demo did none of that: nothing was booked, charged or sent.")));
    const actions = el("div", { class: "cta-row" },
      el("a", { href: "/#book-meeting", class: "btn-primary px-6 py-3 rounded-xl font-semibold text-sm" }, "Request a call about your salon"),
      el("button", { type: "button", class: "btn-ghost px-6 py-3 rounded-xl font-semibold text-sm", on: { click: () => { Object.assign(state, { service: null, staff: null, day: null, slot: null, firstName: "" }); go(0); } } }, "Start the demo again"));
    panel.append(actions);
  }

  render();
})();
