import { SITE_CONFIG } from "./siteData.js";
import { ENQUIRY_PROGRAM_OPTIONS } from "./enquiryLogic.js";

/**
 * Server-side validation and email formatting for website enquiries
 * delivered through the Resend email API.
 */

export const BATCH_OPTIONS = ["Morning Batch", "Afternoon Batch", "Evening Batch"];

export const FIELD_LIMITS = {
  studentName: 80,
  phone: 20,
  email: 120,
  message: 2000,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

/**
 * Validate and normalise an untrusted request body.
 * Returns { isValid, errors, data, isSpam }.
 */
export function parseEnquiryPayload(body) {
  const input = body && typeof body === "object" ? body : {};

  // Honeypot: real visitors never see or fill the "website" field.
  const isSpam = typeof input.website === "string" && input.website.trim() !== "";

  const data = {
    studentName: cleanString(input.studentName, FIELD_LIMITS.studentName),
    phone: cleanString(input.phone, FIELD_LIMITS.phone),
    email: cleanString(input.email, FIELD_LIMITS.email),
    program: cleanString(input.program, 100),
    preferredBatch: cleanString(input.preferredBatch, 40),
    message: cleanString(input.message, FIELD_LIMITS.message),
  };

  const errors = {};

  if (data.studentName.length < 2) {
    errors.studentName = "Please enter the student's full name.";
  }

  const digits = data.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = "Please enter a valid 10-digit mobile number.";
  }

  if (data.email && !EMAIL_PATTERN.test(data.email)) {
    errors.email = "Please enter a valid email address or leave it blank.";
  }

  if (!ENQUIRY_PROGRAM_OPTIONS.includes(data.program)) {
    errors.program = "Please select a class or exam track.";
  }

  if (data.preferredBatch && !BATCH_OPTIONS.includes(data.preferredBatch)) {
    data.preferredBatch = "";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data,
    isSpam,
  };
}

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function enquiryRows(data) {
  return [
    ["Student Name", data.studentName],
    ["Mobile Number", data.phone],
    ["Email", data.email || "Not provided"],
    ["Program", data.program],
    ["Preferred Batch", data.preferredBatch || "Not specified"],
    ["Message", data.message || "—"],
  ];
}

/**
 * Build the Resend "send email" request body for a validated enquiry.
 */
export function buildEnquiryEmail(data, { from, to, refCode }) {
  const rows = enquiryRows(data);

  const text = [
    `New website enquiry (${refCode}) from ${SITE_CONFIG.domain}`,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px;font-weight:600;vertical-align:top;white-space:nowrap">${escapeHtml(
          label
        )}</td><td style="padding:6px 12px;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
    )
    .join("");

  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222">
<h2 style="margin:0 0 4px">New website enquiry</h2>
<p style="margin:0 0 16px;color:#666">Reference ${escapeHtml(refCode)} · ${escapeHtml(
    SITE_CONFIG.domain
  )}</p>
<table style="border-collapse:collapse;border:1px solid #ddd">${htmlRows}</table>
<p style="margin-top:16px;color:#666">Call back: <a href="tel:${escapeHtml(
    data.phone.replace(/[^\d+]/g, "")
  )}">${escapeHtml(data.phone)}</a></p>
</div>`;

  const email = {
    from,
    to: [to],
    subject: `New Enquiry: ${data.program} – ${data.studentName}`.replace(/[\r\n]+/g, " "),
    text,
    html,
  };

  if (data.email) {
    email.reply_to = data.email;
  }

  return email;
}
