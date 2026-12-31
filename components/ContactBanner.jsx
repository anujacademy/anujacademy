import Link from "next/link";
import { SITE_CONFIG } from "@/js/siteData";
import styles from "./ContactBanner.module.css";

export default function ContactBanner({
  heading = "Ready to Join the Next Batch at Anuj Academy?",
  subtext = "Speak directly with our academic counseling team for Class 9th, 10th, 10+2, or General Competitive batches.",
}) {
  return (
    <section className={styles.bannerSection}>
      <div className={`container ${styles.bannerCard}`}>
        <div className={styles.bannerContent}>
          <span className={styles.bannerTag}>Admissions Open • {SITE_CONFIG.domain}</span>
          <h2 className={styles.bannerTitle}>{heading}</h2>
          <p className={styles.bannerText}>{subtext}</p>
        </div>

        <div className={styles.bannerActions}>
          <a
            id="cta-banner-call"
            href={SITE_CONFIG.phoneHref}
            className={styles.ctaWhite}
          >
            Call {SITE_CONFIG.phone}
          </a>
          <a
            id="cta-banner-whatsapp"
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaOutlineLight}
          >
            WhatsApp Enquiry
          </a>
          <Link
            id="cta-banner-email"
            href="/contact/"
            className={styles.ctaGhostLight}
          >
            {SITE_CONFIG.email}
          </Link>
        </div>
      </div>
    </section>
  );
}
