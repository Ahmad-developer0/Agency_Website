/* ============================================
   Call-request time handling, shared by the browser
   (loaded as a module on the homepage) and the server
   (imported by lib/send-core.js), so the time a visitor
   picks, the time we store and the time in every email
   are computed by the same code.

   A visitor picks a PREFERRED date and time in their own
   IANA timezone. It is a request, not a booking: there is
   no calendar behind it, and the team confirms by email.
============================================ */

// The team's own timezone and usual hours (Mon–Sat 09:00–18:00, matching
// the openingHoursSpecification on the homepage). Used only to tell the
// visitor whether their pick falls inside those hours; it never blocks one.
export const TEAM_ZONE = "Asia/Karachi";
export const TEAM_DAYS = [1, 2, 3, 4, 5, 6]; // Monday..Saturday (0 = Sunday)
export const TEAM_START = "09:00";
export const TEAM_END = "18:00";

// A request must be at least this far ahead, and no further out than this.
export const MIN_LEAD_MINUTES = 30;
export const MAX_DAYS_AHEAD = 180;

// Preferred times offered in the form: every 30 minutes, 06:00–21:30 local.
export const PREFERRED_TIMES = Array.from({ length: 32 }, (_, i) => {
  const mins = 6 * 60 + i * 30;
  return `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
});

// Zones listed first in the picker, in this order.
export const COMMON_ZONES = [
  "America/New_York", "America/Chicago", "America/Denver", "America/Phoenix",
  "America/Los_Angeles", "America/Anchorage", "Pacific/Honolulu", "America/Toronto",
  "Europe/London", "Europe/Dublin", "Europe/Berlin", "Europe/Paris", "Europe/Madrid",
  "Asia/Dubai", "Asia/Riyadh", "Asia/Karachi", "Australia/Sydney",
];

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;

/* true for a real IANA zone name the runtime knows ("America/New_York", "UTC") */
export function isValidTimeZone(zone) {
  if (typeof zone !== "string" || zone.length > 64 || !/^[A-Za-z][A-Za-z0-9_+\-/]*$/.test(zone)) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: zone });
    return true;
  } catch {
    return false;
  }
}

/* Every zone the runtime knows, common ones first. Falls back to the common list. */
export function allTimeZones() {
  let zones = [];
  try {
    if (typeof Intl.supportedValuesOf === "function") zones = Intl.supportedValuesOf("timeZone");
  } catch { /* older browsers */ }
  const rest = zones.filter((z) => !COMMON_ZONES.includes(z)).sort();
  return [...COMMON_ZONES.filter(isValidTimeZone), ...rest];
}

/* The visitor's zone from the browser, or null when unknown */
export function detectTimeZone() {
  try {
    const z = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return isValidTimeZone(z) ? z : null;
  } catch {
    return null;
  }
}

function parts(zone, instant) {
  const out = {};
  for (const p of new Intl.DateTimeFormat("en-US", {
    timeZone: zone, hourCycle: "h23", weekday: "short",
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
  }).formatToParts(instant)) out[p.type] = p.value;
  return out;
}

/* Minutes the zone is ahead of UTC at a given instant (DST-aware) */
export function zoneOffsetMinutes(zone, instant) {
  const p = parts(zone, instant);
  const asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute);
  return Math.round((asUTC - Math.floor(instant.getTime() / 60000) * 60000) / 60000);
}

/* Wall-clock date/time of an instant in a zone: { date: "2026-03-08", time: "09:30", weekday: 0..6 } */
export function wallClock(instant, zone) {
  const p = parts(zone, instant);
  const days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${String(+p.hour % 24).padStart(2, "0")}:${p.minute}`, weekday: days[p.weekday] };
}

/* Today's date ("YYYY-MM-DD") in a zone. Not the UTC date: at 8 PM in
   Los Angeles it is already tomorrow in UTC, and in Karachi just after
   midnight it is still yesterday in UTC. */
export function todayIn(zone, now = new Date()) {
  return wallClock(now, zone).date;
}

export function addDays(dateStr, n) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

/* Converts a local date + time in a zone to the UTC instant.
   status: "ok" | "gap" (the time does not exist: clocks jumped forward)
         | "ambiguous" (the time happens twice: clocks fell back; the
           earlier one is returned) | "invalid" */
export function zonedToUtc(dateStr, timeStr, zone) {
  const dm = DATE_RE.exec(dateStr || "");
  const tm = TIME_RE.exec(timeStr || "");
  if (!dm || !tm || !isValidTimeZone(zone)) return { status: "invalid", instant: null };
  const [y, mo, d] = [+dm[1], +dm[2], +dm[3]];
  const check = new Date(Date.UTC(y, mo - 1, d));
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) {
    return { status: "invalid", instant: null };
  }
  const wall = Date.UTC(y, mo - 1, d, +tm[1], +tm[2]);

  // The two offsets the zone can have around this time
  const offA = zoneOffsetMinutes(zone, new Date(wall - 36 * 3600000));
  const offB = zoneOffsetMinutes(zone, new Date(wall + 36 * 3600000));
  const candidates = [...new Set([offA, offB, zoneOffsetMinutes(zone, new Date(wall))])]
    .map((off) => new Date(wall - off * 60000))
    .filter((inst) => { const w = wallClock(inst, zone); return w.date === dateStr && w.time === timeStr; })
    .sort((a, b) => a - b);

  if (!candidates.length) return { status: "gap", instant: null };
  const uniq = [...new Set(candidates.map((c) => c.getTime()))];
  return { status: uniq.length > 1 ? "ambiguous" : "ok", instant: new Date(uniq[0]) };
}

/* "Tue, 3 Nov 2026, 10:00 AM EST" */
export function formatInZone(instant, zone) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: zone, weekday: "short", day: "numeric", month: "short", year: "numeric",
    hour: "numeric", minute: "2-digit", timeZoneName: "short",
  }).format(instant);
}

/* true when the instant falls inside the team's usual hours */
export function withinTeamHours(instant) {
  const w = wallClock(instant, TEAM_ZONE);
  return TEAM_DAYS.includes(w.weekday) && w.time >= TEAM_START && w.time < TEAM_END;
}

/* Checks a requested call time. Used by the form before sending and,
   again, by the server before anything is stored or emailed.
   Returns { ok: true, instant, ... } or { ok: false, code, error }. */
export function checkRequestedTime({ date, time, timezone }, now = new Date()) {
  if (!isValidTimeZone(timezone)) return { ok: false, code: "timezone", error: "Please choose a valid timezone." };
  const res = zonedToUtc(date, time, timezone);
  if (res.status === "invalid") return { ok: false, code: "datetime", error: "Please choose a valid date and time." };
  if (res.status === "gap") {
    return { ok: false, code: "dst_gap", error: "That time does not exist on this date because the clocks change. Please pick another time." };
  }
  const earliest = now.getTime() + MIN_LEAD_MINUTES * 60000;
  if (res.instant.getTime() < earliest) {
    return { ok: false, code: "past", error: "That time has already passed or is too soon. Please pick a later time." };
  }
  if (res.instant.getTime() > now.getTime() + MAX_DAYS_AHEAD * 86400000) {
    return { ok: false, code: "too_far", error: `Please pick a time within the next ${MAX_DAYS_AHEAD} days.` };
  }
  return {
    ok: true,
    instant: res.instant,
    ambiguous: res.status === "ambiguous",
    visitorLabel: formatInZone(res.instant, timezone),
    teamLabel: formatInZone(res.instant, TEAM_ZONE),
    utcISO: res.instant.toISOString(),
    inTeamHours: withinTeamHours(res.instant),
  };
}

/* Times on a date that can still be requested (not past / too soon) */
export function availablePreferredTimes(date, zone, now = new Date()) {
  return PREFERRED_TIMES.filter((t) => checkRequestedTime({ date, time: t, timezone: zone }, now).ok);
}

// Browser: expose for the classic page scripts (assets/js/script.js)
if (typeof window !== "undefined") {
  window.NxTime = {
    TEAM_ZONE, PREFERRED_TIMES, COMMON_ZONES, MIN_LEAD_MINUTES, MAX_DAYS_AHEAD,
    isValidTimeZone, allTimeZones, detectTimeZone, zoneOffsetMinutes, wallClock, todayIn, addDays,
    zonedToUtc, formatInZone, withinTeamHours, checkRequestedTime, availablePreferredTimes,
  };
  window.dispatchEvent(new Event("nxtime-ready"));
}
