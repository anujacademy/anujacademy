"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/js/siteData";
import {
  buildEmailEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  ENQUIRY_PROGRAM_OPTIONS,
  generateReferenceCode,
  validateEnquiryForm,
} from "@/js/enquiryLogic";
import styles from "./EnquiryForm.module.css";

const INITIAL_FORM = {
  studentName: "",
  phone: "",
  email: "",
  program: ENQUIRY_PROGRAM_OPTIONS[0],
  preferredBatch: "Morning Batch",
  message: "",
  website: "",
};

export default function EnquiryForm({
  heading = "Book a Free Demo Class or Request Callback",
  subtitle = "Fill in the student details below and our counseling desk will get back to you shortly.",
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedState, setSubmittedState] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSending) return;

    const validation = validateEnquiryForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSendError("");
    setIsSending(true);

    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.ok) {
        if (result.errors) setErrors(result.errors);
        setSendError(
          result.error ||
            (result.errors
              ? "Please correct the highlighted fields."
              : "We could not send your enquiry. Please try WhatsApp or call us.")
        );
        return;
      }

      setSubmittedState({
        refCode: result.refCode || generateReferenceCode(),
        whatsappUrl: buildWhatsAppEnquiryUrl(formData),
        snapshot: { ...formData },
      });
    } catch {
      setSendError("Network error. Please check your connection or contact us on WhatsApp.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className={styles.formWrapper}>
      <h2 className={styles.formHeading}>{heading}</h2>
      <p className={styles.formSubtitle}>{subtitle}</p>

      {submittedState ? (
        <div id="enquiry-confirmation-card" className={styles.successCard}>
          <div className={styles.successBadge}>
            Enquiry Sent • Ref {submittedState.refCode}
          </div>
          <h3>Thank you, {submittedState.snapshot.studentName}!</h3>
          <p>
            Your enquiry for <strong>{submittedState.snapshot.program}</strong> (
            {submittedState.snapshot.preferredBatch}) has reached our counseling
            desk. We will call you back soon. For a faster reply, you can also
            message us on WhatsApp or call <strong>{SITE_CONFIG.phone}</strong>.
          </p>

          <div className={styles.successActions}>
            <a
              id="enquiry-send-whatsapp"
              href={submittedState.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btnPrimary"
            >
              Also message on WhatsApp
            </a>
            <button
              id="enquiry-reset-btn"
              type="button"
              className="btnOutline"
              onClick={() => {
                setSubmittedState(null);
                setFormData(INITIAL_FORM);
              }}
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form id="academy-enquiry-form" onSubmit={handleSubmit} noValidate className={styles.form}>
          <div className={styles.fieldRow}>
            <div className={styles.fieldGroup}>
              <label htmlFor="enquiry-student-name" className={styles.label}>
                Student Full Name *
              </label>
              <input
                id="enquiry-student-name"
                name="studentName"
                type="text"
                value={formData.studentName}
                onChange={handleChange}
                placeholder="e.g., Rahul Kumar"
                className={styles.input}
                required
              />
              {errors.studentName && (
                <span className={styles.errorText}>{errors.studentName}</span>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="enquiry-phone" className={styles.label}>
                Mobile Number *
              </label>
              <input
                id="enquiry-phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                className={styles.input}
                required
              />
              {errors.phone && (
                <span className={styles.errorText}>{errors.phone}</span>
              )}
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="enquiry-email" className={styles.label}>
              Email (Optional)
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="So we can reply by email"
              className={styles.input}
            />
            {errors.email && (
              <span className={styles.errorText}>{errors.email}</span>
            )}
          </div>

          <div className={styles.honeypot} aria-hidden="true">
            <label htmlFor="enquiry-website">Website</label>
            <input
              id="enquiry-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={handleChange}
            />
          </div>

          <div className={styles.fieldRow}>
            <div className={styles.fieldGroup}>
              <label htmlFor="enquiry-program" className={styles.label}>
                Class / Exam Track *
              </label>
              <select
                id="enquiry-program"
                name="program"
                value={formData.program}
                onChange={handleChange}
                className={styles.input}
              >
                {ENQUIRY_PROGRAM_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.program && (
                <span className={styles.errorText}>{errors.program}</span>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="enquiry-batch" className={styles.label}>
                Preferred Batch Slot
              </label>
              <select
                id="enquiry-batch"
                name="preferredBatch"
                value={formData.preferredBatch}
                onChange={handleChange}
                className={styles.input}
              >
                <option value="Morning Batch">Morning Batch</option>
                <option value="Afternoon Batch">Afternoon Batch</option>
                <option value="Evening Batch">Evening Batch</option>
              </select>
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="enquiry-message" className={styles.label}>
              Subjects or Questions (Optional)
            </label>
            <textarea
              id="enquiry-message"
              name="message"
              rows={3}
              value={formData.message}
              onChange={handleChange}
              placeholder="Share target board/exam, subjects needed, or preferred callback time..."
              className={styles.textarea}
            />
          </div>

          {sendError && (
            <div id="enquiry-send-error" className={styles.sendError} role="alert">
              <p>{sendError}</p>
              <div className={styles.sendErrorActions}>
                <a
                  href={buildWhatsAppEnquiryUrl(formData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btnOutline"
                >
                  Send via WhatsApp
                </a>
                <a href={buildEmailEnquiryUrl(formData)} className="btnOutline">
                  Send via Email App
                </a>
              </div>
            </div>
          )}

          <div className={styles.submitRow}>
            <button
              id="enquiry-submit-btn"
              type="submit"
              className="btnPrimary"
              disabled={isSending}
            >
              {isSending ? "Sending…" : "Send Enquiry & Book Demo"}
            </button>
            <span className={styles.helperNote}>
              Or call directly:{" "}
              <a href={SITE_CONFIG.phoneHref} className={styles.phoneLink}>
                {SITE_CONFIG.phone}
              </a>
            </span>
          </div>
        </form>
      )}
    </div>
  );
}
