import { test } from "node:test";
import assert from "node:assert/strict";
import {
  zonedToUtc, checkRequestedTime, todayIn, availablePreferredTimes, isValidTimeZone,
  allTimeZones, withinTeamHours, formatInZone, addDays,
} from "../assets/js/booking-time.js";

const NOW = new Date("2026-12-20T12:00:00Z"); // fixed "now" for every test

test("10:00 local on a winter date converts correctly in the six target zones", () => {
  const cases = {
    "America/New_York": "2027-01-12T15:00:00.000Z",    // EST, UTC-5
    "America/Los_Angeles": "2027-01-12T18:00:00.000Z", // PST, UTC-8
    "Europe/London": "2027-01-12T10:00:00.000Z",       // GMT
    "Europe/Berlin": "2027-01-12T09:00:00.000Z",       // CET, UTC+1
    "Asia/Dubai": "2027-01-12T06:00:00.000Z",          // GST, UTC+4, no DST
    "Asia/Karachi": "2027-01-12T05:00:00.000Z",        // PKT, UTC+5, no DST
  };
  for (const [zone, iso] of Object.entries(cases)) {
    const r = checkRequestedTime({ date: "2027-01-12", time: "10:00", timezone: zone }, NOW);
    assert.equal(r.ok, true, zone);
    assert.equal(r.utcISO, iso, zone);
  }
});

test("summer dates use daylight time (EDT, PDT, BST, CEST)", () => {
  assert.equal(zonedToUtc("2027-07-12", "10:00", "America/New_York").instant.toISOString(), "2027-07-12T14:00:00.000Z");
  assert.equal(zonedToUtc("2027-07-12", "10:00", "America/Los_Angeles").instant.toISOString(), "2027-07-12T17:00:00.000Z");
  assert.equal(zonedToUtc("2027-07-12", "10:00", "Europe/London").instant.toISOString(), "2027-07-12T09:00:00.000Z");
  assert.equal(zonedToUtc("2027-07-12", "10:00", "Europe/Berlin").instant.toISOString(), "2027-07-12T08:00:00.000Z");
});

test("a time skipped by spring-forward is rejected, not silently shifted", () => {
  // US: 2027-03-14 02:00 → 03:00; EU: 2027-03-28 at 01:00 UTC
  assert.equal(zonedToUtc("2027-03-14", "02:30", "America/New_York").status, "gap");
  assert.equal(zonedToUtc("2027-03-14", "02:30", "America/Los_Angeles").status, "gap");
  assert.equal(zonedToUtc("2027-03-28", "01:30", "Europe/London").status, "gap");
  assert.equal(zonedToUtc("2027-03-28", "02:30", "Europe/Berlin").status, "gap");
  const r = checkRequestedTime({ date: "2027-03-14", time: "02:30", timezone: "America/New_York" }, NOW);
  assert.equal(r.ok, false);
  assert.equal(r.code, "dst_gap");
});

test("a time repeated by fall-back resolves to the earlier occurrence", () => {
  const r = zonedToUtc("2027-11-07", "01:30", "America/New_York");
  assert.equal(r.status, "ambiguous");
  assert.equal(r.instant.toISOString(), "2027-11-07T05:30:00.000Z"); // 01:30 EDT
  assert.equal(zonedToUtc("2027-10-31", "01:30", "Europe/London").instant.toISOString(), "2027-10-31T00:30:00.000Z");
});

test("the day just after DST changes still converts normally", () => {
  assert.equal(zonedToUtc("2027-03-15", "09:00", "America/New_York").instant.toISOString(), "2027-03-15T13:00:00.000Z");
  assert.equal(zonedToUtc("2027-11-08", "09:00", "America/New_York").instant.toISOString(), "2027-11-08T14:00:00.000Z");
});

test("'today' follows the visitor's zone, not UTC (date rollover)", () => {
  // 2026-12-21 03:30 UTC: still the 20th in Los Angeles and New York, the 21st in Karachi and Dubai
  const t = new Date("2026-12-21T03:30:00Z");
  assert.equal(todayIn("America/Los_Angeles", t), "2026-12-20");
  assert.equal(todayIn("America/New_York", t), "2026-12-20");
  assert.equal(todayIn("Europe/London", t), "2026-12-21");
  assert.equal(todayIn("Asia/Karachi", t), "2026-12-21");
  // 2026-12-20 19:30 UTC: already the 21st in Karachi (00:30)
  assert.equal(todayIn("Asia/Karachi", new Date("2026-12-20T19:30:00Z")), "2026-12-21");
});

test("past and too-soon times are rejected; today's list only has future times", () => {
  // NOW = 12:00 UTC = 07:00 in New York
  assert.equal(checkRequestedTime({ date: "2026-12-20", time: "06:30", timezone: "America/New_York" }, NOW).code, "past");
  assert.equal(checkRequestedTime({ date: "2026-12-20", time: "07:00", timezone: "America/New_York" }, NOW).code, "past"); // < 30 min lead
  assert.equal(checkRequestedTime({ date: "2026-12-20", time: "07:30", timezone: "America/New_York" }, NOW).ok, true);
  const times = availablePreferredTimes("2026-12-20", "America/New_York", NOW);
  assert.equal(times[0], "07:30");
  // In Karachi it is 17:00: only 17:30 onwards is left
  assert.equal(availablePreferredTimes("2026-12-20", "Asia/Karachi", NOW)[0], "17:30");
  // Yesterday has nothing
  assert.deepEqual(availablePreferredTimes("2026-12-19", "Asia/Karachi", NOW), []);
});

test("requests more than 180 days out, invalid dates and invalid zones are rejected", () => {
  assert.equal(checkRequestedTime({ date: addDays("2026-12-20", 200), time: "10:00", timezone: "Asia/Dubai" }, NOW).code, "too_far");
  assert.equal(checkRequestedTime({ date: "2027-02-30", time: "10:00", timezone: "Asia/Dubai" }, NOW).code, "datetime");
  assert.equal(checkRequestedTime({ date: "2027-01-12", time: "25:00", timezone: "Asia/Dubai" }, NOW).code, "datetime");
  assert.equal(checkRequestedTime({ date: "2027-01-12", time: "10:00", timezone: "Mars/Olympus" }, NOW).code, "timezone");
  assert.equal(checkRequestedTime({ date: "2027-01-12", time: "10:00", timezone: "<script>" }, NOW).code, "timezone");
  assert.equal(isValidTimeZone("PKT"), false);
});

test("team hours are Mon–Sat 09:00–18:00 Karachi time", () => {
  assert.equal(withinTeamHours(new Date("2027-01-12T05:00:00Z")), true);  // Tue 10:00 PKT
  assert.equal(withinTeamHours(new Date("2027-01-12T15:00:00Z")), false); // Tue 20:00 PKT (10:00 New York)
  assert.equal(withinTeamHours(new Date("2027-01-17T05:00:00Z")), false); // Sunday
});

test("labels show the zone abbreviation and the timezone list starts with common zones", () => {
  assert.match(formatInZone(new Date("2027-01-12T15:00:00Z"), "America/New_York"), /10:00 AM EST/);
  const zones = allTimeZones();
  assert.equal(zones[0], "America/New_York");
  assert.ok(zones.includes("Asia/Karachi"));
  assert.equal(new Set(zones).size, zones.length);
});
