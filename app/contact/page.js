import PageHeader from "@/components/PageHeader";
import EnquiryForm from "@/components/EnquiryForm";
import SocialLinks from "@/components/SocialLinks";
import { MAPS_LINK, SITE_CONFIG } from "@/js/siteData";
import styles from "./contact.module.css";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Anuj Academy (anujacademy.in) for coaching in Class 9th, 10th, 10+2 and General Competitive Examinations. Phone: 9576024034 | Email: anujacademy1@gmail.com.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        currentPage="Contact"
        title="Connect With Anuj Academy"
        description="Call, WhatsApp, or email our admissions desk for batch schedules, fee details, or academic counseling."
      />

      <section className="section">
        <div className={`container ${styles.contactLayout}`}>
          <div className={styles.detailsCol}>
            <div className={styles.brandHeader}>
              <img
                src={SITE_CONFIG.bannerLogo}
                alt="Anuj Academy Banner Logo"
                className={styles.contactBannerImg}
              />
            </div>

            <div className={styles.cardStack}>
              <div className={styles.infoCard}>
                <span className={styles.cardLabel}>Phone &amp; WhatsApp</span>
                <a
                  id="contact-page-phone"
                  href={SITE_CONFIG.phoneHref}
                  className={styles.cardPrimaryValue}
                >
                  {SITE_CONFIG.phone}
                </a>
                <div className={styles.cardActions}>
                  <a href={SITE_CONFIG.phoneHref} className="btnPrimary">
                    Call Now
                  </a>
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btnOutline"
                  >
                    Message on WhatsApp
                  </a>
                </div>
              </div>

              <div className={styles.infoCard}>
                <span className={styles.cardLabel}>Email Support</span>
                <a
                  id="contact-page-email"
                  href={SITE_CONFIG.emailHref}
                  className={styles.cardPrimaryValue}
                >
                  {SITE_CONFIG.email}
                </a>
                <p className={styles.cardHint}>
                  Write to us for syllabus details, fee structure, or parent
                  meeting appointments.
                </p>
              </div>

              <div className={styles.infoCard}>
                <span className={styles.cardLabel}>Academy Address</span>
                <p id="contact-page-address" className={styles.cardPrimaryValue}>
                  {SITE_CONFIG.address}
                </p>
                <div className={styles.cardActions}>
                  <a
                    href={MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btnOutline"
                  >
                    Get Directions
                  </a>
                </div>
              </div>

              <div className={styles.infoCard}>
                <span className={styles.cardLabel}>Follow &amp; Message Us</span>
                <SocialLinks showHandles />
              </div>

              <div className={styles.infoCard}>
                <span className={styles.cardLabel}>Academy Hours &amp; Website</span>
                <p className={styles.timingLine}>{SITE_CONFIG.timings}</p>
                <p className={styles.timingLine}>{SITE_CONFIG.officeHours}</p>
                <p className={styles.domainLine}>
                  Domain: <strong>{SITE_CONFIG.domain}</strong>
                </p>
              </div>
            </div>
          </div>

          <div className={styles.formCol}>
            <EnquiryForm
              heading="Send an Admission or Counseling Message"
              subtitle="Fill in your details and send. Our counseling desk receives your message instantly and will call you back."
            />
          </div>
        </div>
      </section>
    </>
  );
}
