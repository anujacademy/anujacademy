import { SITE_CONFIG } from "./siteData.js";

/**
 * Pure JavaScript validation, message formatting, and direct WhatsApp/Email URL builders
 * for static site admission & contact enquiries.
 */

export const ENQUIRY_PROGRAM_OPTIONS = [
  "Class 9th Foundation",
  "Class 10th Board Excellence",
  "Class 11th & 12th (10+2) Science",
  "Class 11th & 12th (10+2) Commerce & Arts",
  "SSC / Railway / General Competitive Exams",
  "Banking / Defence / State Police",
];

export function validateEnquiryForm(formData) {
  const errors = {};

  if (!formData.studentName || formData.studentName.trim().length < 2) {
    errors.studentName = "Please enter the student's full name.";
  }

  const cleanedPhone = (formData.phone || "").replace(/\D/g, "");
  if (cleanedPhone.length < 10) {
    errors.phone = "Please enter a valid 10-digit mobile number.";
  }

  if (!formData.program) {
    errors.program = "Please select a class or exam track.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildEnquiryMessage(formData) {
  const lines = [
    `Hello Anuj Academy (${SITE_CONFIG.domain}),`,
    `Student Name: ${formData.studentName.trim()}`,
    `Mobile Number: ${formData.phone.trim()}`,
    `Program Interested: ${formData.program}`,
  ];

  if (formData.preferredBatch) {
    lines.push(`Preferred Batch: ${formData.preferredBatch}`);
  }

  if (formData.message && formData.message.trim()) {
    lines.push(`Message: ${formData.message.trim()}`);
  }

  return lines.join("\n");
}

export function buildWhatsAppEnquiryUrl(formData) {
  const text = encodeURIComponent(buildEnquiryMessage(formData));
  return `${SITE_CONFIG.whatsappHref}?text=${text}`;
}

export function buildEmailEnquiryUrl(formData) {
  const subject = encodeURIComponent(
    `Admission Enquiry - ${formData.program} (${formData.studentName.trim()})`
  );
  const body = encodeURIComponent(buildEnquiryMessage(formData));
  return `${SITE_CONFIG.emailHref}?subject=${subject}&body=${body}`;
}

export function generateReferenceCode() {
  const timestamp = Date.now().toString().slice(-5);
  return `AA-${timestamp}`;
}
