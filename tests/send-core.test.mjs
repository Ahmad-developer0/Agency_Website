import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

// No real services: a fake Resend key, no Supabase, no Turnstile secret,
// and every outgoing request captured by a fake fetch.
process.env.RESEND_API_KEY = "re_test_fake";
delete process.env.SUPABASE_URL;
delete process.env.SUPABASE_SERVICE_KEY;
delete process.env.TURNSTILE_SECRET_KEY;
delete process.env.MAIL_DRY_RUN;

let sent = [];
let failNext = 0;
globalThis.fetch = async (url, opts) => {
  assert.equal(url, "https://api.resend.com/emails", "only Resend may be called");
  if (failNext > 0) { failNext--; return new Response("boom", { status: 500 }); }
  sent.push(JSON.parse(opts.body));
  return Response.json({ id: "fake" });
};

const { sendContactEmail } = await import("../lib/send-core.js");
let ipCounter = 0;
const ip = () => `10.0.0.${++ipCounter}`; // fresh IP per call: the 5/hour limit is not under test here

const tomorrow = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" })
  .format(new Date(Date.now() + 2 * 86400000));

function callRequest(extra = {}) {
  return {
    type: "booking", name: "Test Visitor", email: "visitor@example.com", phone: "", company: "",
    service: "Salon & Barbershop Booking Setup", date: tomorrow, time: "10:00",
    timezone: "America/New_York", message: "Two chairs", consent: true,
    requestId: `req-${Math.random().toString(36).slice(2, 12)}`, ...extra,
  };
}

beforeEach(() => { sent = []; failNext = 0; });

test("a valid call request emails the team and the visitor, worded as a request", async () => {
  const r = await sendContactEmail(callRequest({ attribution: { utm_source: "google", utm_campaign: "salon<script>" } }), ip());
  assert.equal(r.status, 200);
  assert.equal(sent.length, 2);
  const [admin, customer] = sent;
  assert.match(admin.subject, /New Call Request \(to confirm\)/);
  assert.match(admin.html, /America\/New_York/);
  assert.match(admin.html, /PKT/);                       // team time
  assert.match(admin.html, /T1[45]:00:00\.000Z/);        // UTC (EST or EDT)
  assert.match(admin.html, /google/);
  assert.match(admin.html, /salon&lt;script&gt;/);       // attribution escaped
  assert.doesNotMatch(customer.subject, /Confirmed/i);
  assert.match(customer.html, /not confirmed yet/i);
  assert.match(customer.html, /10:00 AM E[SD]T/);
  assert.doesNotMatch(customer.html, /utm|google/);      // attribution only goes to the team
});

test("a past time is refused by the server even if the page allowed it", async () => {
  const r = await sendContactEmail(callRequest({ date: "2020-01-01" }), ip());
  assert.equal(r.status, 400);
  assert.equal(r.body.code, "time");
  assert.equal(sent.length, 0);
});

test("a time inside a DST gap and an invalid zone are refused", async () => {
  assert.equal((await sendContactEmail(callRequest({ date: "2027-03-14", time: "02:30" }), ip())).body.code, "time");
  assert.equal((await sendContactEmail(callRequest({ timezone: "Not/AZone" }), ip())).body.code, "time");
  assert.equal(sent.length, 0);
});

test("repeat clicks with the same requestId send once", async () => {
  const body = callRequest();
  const results = await Promise.all([sendContactEmail(body, ip()), sendContactEmail(body, ip())]);
  const again = await sendContactEmail(body, ip());
  assert.ok(results.every((r) => r.status === 200));
  assert.equal(again.body.duplicate, true);
  assert.equal(sent.length, 2); // one admin + one customer email, not four
});

test("a failed send returns 500 and the same request can be retried", async () => {
  const body = callRequest();
  failNext = 1;
  const first = await sendContactEmail(body, ip());
  assert.equal(first.status, 500);
  const retry = await sendContactEmail(body, ip());
  assert.equal(retry.status, 200);
  assert.equal(retry.body.duplicate, undefined);
  assert.equal(sent.length, 2);
});

test("quote requests get their own subject lines", async () => {
  const r = await sendContactEmail({ type: "quote", name: "Q", email: "q@example.com", subject: "Get a Quote", message: "A salon site", consent: true }, ip());
  assert.equal(r.status, 200);
  assert.match(sent[0].subject, /New Quote Request/);
  assert.match(sent[1].subject, /quote request/);
});

test("consent is still required and unknown lead types fall back to contact", async () => {
  assert.equal((await sendContactEmail({ ...callRequest(), consent: false }, ip())).body.code, "consent");
  await sendContactEmail({ type: "weird", name: "C", email: "c@example.com", message: "hi", consent: true }, ip());
  assert.match(sent[0].subject, /New Contact/);
});

test("the 5-per-hour rate limit still applies per IP", async () => {
  const same = "10.9.9.9";
  const codes = [];
  for (let i = 0; i < 6; i++) {
    codes.push((await sendContactEmail({ type: "contact", name: "R", email: "r@example.com", message: "x", consent: true }, same)).status);
  }
  assert.deepEqual(codes, [200, 200, 200, 200, 200, 429]);
});

test("MAIL_DRY_RUN sends nothing locally and is ignored in production", async () => {
  process.env.MAIL_DRY_RUN = "1";
  const r = await sendContactEmail(callRequest(), ip());
  assert.equal(r.body.dryRun, true);
  assert.equal(sent.length, 0);
  process.env.VERCEL_ENV = "production";
  const p = await sendContactEmail(callRequest(), ip());
  assert.equal(p.body.dryRun, undefined);
  assert.equal(sent.length, 2);
  delete process.env.VERCEL_ENV;
  delete process.env.MAIL_DRY_RUN;
});
