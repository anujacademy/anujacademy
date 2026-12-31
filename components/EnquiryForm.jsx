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
  program: ENQUIRY_PROGRAM_OPTIONS[0],
  preferredBatch: "Morning Batch",
  message: "",
};

export default function EnquiryForm({
  heading = "Book a Free Demo Class or Request Callback",
  subtitle = "Fill in the student details below. You can send your enquiry immediately via WhatsApp or Email to our counseling desk.",
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedState, setSubmittedState] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateEnquiryForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedState({
      refCode: generateReferenceCode(),
      whatsappUrl: buildWhatsAppEnquiryUrl(formData),
      emailUrl: buildEmailEnquiryUrl(formData),
      snapshot: { ...formData },
    });
  };

  return (
    <div className={styles.formWrapper}>
      <h2 className={styles.formHeading}>{heading}</h2>
      <p className={styles.formSubtitle}>{subtitle}</p>

      {submittedState ? (
        <div id="enquiry-confirmation-card" className={styles.successCard}>
          <div className={styles.successBadge}>
            Enquiry Prepared • Ref {submittedState.refCode}
          </div>
          <h3>Thank you, {submittedState.snapshot.studentName}!</h3>
          <p>
            Your enquiry for <strong>{submittedState.snapshot.program}</strong> (
            {submittedState.snapshot.preferredBatch}) is ready. Complete instant
            delivery to our office using WhatsApp or Email below, or call us
            directly on <strong>{SITE_CONFIG.phone}</strong>.
          </p>

          <div className={styles.successActions}>
            <a
              id="enquiry-send-whatsapp"
              href={submittedState.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btnPrimary"
            >
              Send via WhatsApp ({SITE_CONFIG.phone})
            </a>
            <a
              id="enquiry-send-email"
              href={submittedState.emailUrl}
              className="btnSecondary"
            >
              Send via Email ({SITE_CONFIG.email})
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

          <div className={styles.submitRow}>
            <button id="enquiry-submit-btn" type="submit" className="btnPrimary">
              Prepare Enquiry &amp; Book Demo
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
