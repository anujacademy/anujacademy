// Test suite for the website contact form → Resend email feature.
// Uses mocked data and a mocked Resend API; no real emails are sent.
// Run with: npm test

import { test, describe, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";

import {
  buildEnquiryEmail,
  escapeHtml,
  parseEnquiryPayload,
} from "../js/contactEmail.js";
import { POST } from "../app/api/contact/route.js";

const VALID = {
  studentName: "Test Student",
  phone: "98765 43210",
  email: "parent@example.com",
  program: "Class 10th Board Excellence",
  preferredBatch: "Evening Batch",
  message: "Need maths and science.",
  website: "",
};

function makeRequest(body, raw = false) {
  return new Request("http://localhost/api/contact/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: raw ? body : JSON.stringify(body),
  });
}

describe("parseEnquiryPayload", () => {
  test("accepts a valid enquiry", () => {
    const result = parseEnquiryPayload(VALID);
    assert.equal(result.isValid, true);
    assert.equal(result.isSpam, false);
    assert.equal(result.data.studentName, "Test Student");
  });

  test("email is optional", () => {
    const result = parseEnquiryPayload({ ...VALID, email: "" });
    assert.equal(result.isValid, true);
  });

  test("rejects short name, bad phone, bad email and unknown program", () => {
    const result = parseEnquiryPayload({
      studentName: "A",
      phone: "12345",
      email: "not-an-email",
      program: "Hacking 101",
    });
    assert.equal(result.isValid, false);
    assert.deepEqual(Object.keys(result.errors).sort(), [
      "email",
      "phone",
      "program",
      "studentName",
    ]);
  });

  test("handles missing or non-object bodies", () => {
    assert.equal(parseEnquiryPayload(null).isValid, false);
    assert.equal(parseEnquiryPayload("text").isValid, false);
    assert.equal(parseEnquiryPayload({ studentName: 42 }).isValid, false);
  });

  test("trims and truncates long input", () => {
    const result = parseEnquiryPayload({
      ...VALID,
      studentName: "  Test Student  ",
      message: "x".repeat(5000),
    });
    assert.equal(result.data.studentName, "Test Student");
    assert.equal(result.data.message.length, 2000);
  });

  test("drops unknown batch values", () => {
    const result = parseEnquiryPayload({ ...VALID, preferredBatch: "Midnight" });
    assert.equal(result.isValid, true);
    assert.equal(result.data.preferredBatch, "");
  });

  test("flags honeypot submissions as spam", () => {
    assert.equal(parseEnquiryPayload({ ...VALID, website: "http://spam" }).isSpam, true);
  });
});

describe("buildEnquiryEmail", () => {
  const opts = { from: "Site <from@example.com>", to: "inbox@example.com", refCode: "AA-12345" };

  test("builds a Resend payload with reply_to", () => {
    const { data } = parseEnquiryPayload(VALID);
    const email = buildEnquiryEmail(data, opts);
    assert.equal(email.from, opts.from);
    assert.deepEqual(email.to, ["inbox@example.com"]);
    assert.equal(email.reply_to, "parent@example.com");
    assert.match(email.subject, /Class 10th Board Excellence – Test Student/);
    assert.match(email.text, /Mobile Number: 98765 43210/);
    assert.match(email.html, /AA-12345/);
  });

  test("omits reply_to when no email given", () => {
    const { data } = parseEnquiryPayload({ ...VALID, email: "" });
    assert.equal("reply_to" in buildEnquiryEmail(data, opts), false);
  });

  test("escapes HTML so visitors cannot inject markup", () => {
    const { data } = parseEnquiryPayload({
      ...VALID,
      studentName: "<script>alert(1)</script>",
      message: '<img src=x onerror="x">',
    });
    const email = buildEnquiryEmail(data, opts);
    assert.equal(email.html.includes("<script>"), false);
    assert.equal(email.html.includes("<img"), false);
    assert.match(email.html, /&lt;script&gt;/);
  });

  test("escapeHtml covers all special characters", () => {
    assert.equal(escapeHtml(`&<>"'`), "&amp;&lt;&gt;&quot;&#39;");
  });
});

describe("POST /api/contact", () => {
  const realFetch = globalThis.fetch;
  const realError = console.error;
  let calls;
  let fakeResponse;

  beforeEach(() => {
    calls = [];
    fakeResponse = () => new Response(JSON.stringify({ id: "mock-id" }), { status: 200 });
    globalThis.fetch = async (url, init) => {
      calls.push({ url, init });
      return fakeResponse();
    };
    console.error = () => {};
    process.env.RESEND_API_KEY = "re_test_mock_key";
    delete process.env.CONTACT_TO_EMAIL;
    delete process.env.CONTACT_FROM_EMAIL;
  });

  afterEach(() => {
    globalThis.fetch = realFetch;
    console.error = realError;
    delete process.env.RESEND_API_KEY;
  });

  test("sends the enquiry to Resend and returns a reference", async () => {
    const res = await POST(makeRequest(VALID));
    const json = await res.json();
    assert.equal(res.status, 200);
    assert.equal(json.ok, true);
    assert.match(json.refCode, /^AA-\d{5}$/);

    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, "https://api.resend.com/emails");
    assert.equal(calls[0].init.headers.Authorization, "Bearer re_test_mock_key");
    const sent = JSON.parse(calls[0].init.body);
    assert.deepEqual(sent.to, ["anujacademy1@gmail.com"]);
    assert.equal(sent.from, "Anuj Academy Website <onboarding@resend.dev>");
    assert.equal(sent.reply_to, "parent@example.com");
  });

  test("uses CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL when set", async () => {
    process.env.CONTACT_TO_EMAIL = "other@example.com";
    process.env.CONTACT_FROM_EMAIL = "Anuj Academy <website@example.com>";
    await POST(makeRequest(VALID));
    const sent = JSON.parse(calls[0].init.body);
    assert.deepEqual(sent.to, ["other@example.com"]);
    assert.equal(sent.from, "Anuj Academy <website@example.com>");
  });

  test("returns 422 with field errors for invalid input", async () => {
    const res = await POST(makeRequest({ ...VALID, phone: "123" }));
    const json = await res.json();
    assert.equal(res.status, 422);
    assert.ok(json.errors.phone);
    assert.equal(calls.length, 0);
  });

  test("returns 400 for malformed JSON", async () => {
    const res = await POST(makeRequest("{not json", true));
    assert.equal(res.status, 400);
    assert.equal(calls.length, 0);
  });

  test("silently accepts spam without sending", async () => {
    const res = await POST(makeRequest({ ...VALID, website: "spam.example" }));
    assert.equal(res.status, 200);
    assert.equal((await res.json()).ok, true);
    assert.equal(calls.length, 0);
  });

  test("returns 503 when the API key is missing", async () => {
    delete process.env.RESEND_API_KEY;
    const res = await POST(makeRequest(VALID));
    assert.equal(res.status, 503);
    assert.equal(calls.length, 0);
  });

  test("returns 502 when Resend rejects the email", async () => {
    fakeResponse = () => new Response('{"message":"bad"}', { status: 403 });
    const res = await POST(makeRequest(VALID));
    assert.equal(res.status, 502);
    assert.equal((await res.json()).ok, false);
  });

  test("returns 502 when the network fails", async () => {
    globalThis.fetch = async () => {
      throw new Error("offline");
    };
    const res = await POST(makeRequest(VALID));
    assert.equal(res.status, 502);
  });
});
