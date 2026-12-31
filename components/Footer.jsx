import Link from "next/link";
import { MAPS_LINK, NAV_LINKS, SITE_CONFIG } from "@/js/siteData";
import SocialLinks from "./SocialLinks";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.brandCol}>
          <div className={styles.logoCard}>
            <img
              src={SITE_CONFIG.bannerLogo}
              alt="Anuj Academy — Soaring for Success"
              className={styles.bannerImage}
            />
          </div>
          <p className={styles.brandSummary}>
            Dedicated academic coaching for Class 9th, 10th, 10+2 (11th &amp; 12th)
            Boards and General Competitive Examinations with structured testing,
            concept clarity, and personal mentorship.
          </p>
          <div className={styles.socialRow}>
            <SocialLinks variant="dark" />
          </div>
        </div>

        <div className={styles.linksCol}>
          <h3 className={styles.colHeading}>Quick Links</h3>
          <ul className={styles.linkList}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.footerLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.linksCol}>
          <h3 className={styles.colHeading}>Coaching Tracks</h3>
          <ul className={styles.linkList}>
            <li>
              <Link href="/courses/" className={styles.footerLink}>
                Class 9th Foundation
              </Link>
            </li>
            <li>
              <Link href="/courses/" className={styles.footerLink}>
                Class 10th Board Target
              </Link>
            </li>
            <li>
              <Link href="/courses/" className={styles.footerLink}>
                Class 11th &amp; 12th (10+2)
              </Link>
            </li>
            <li>
              <Link href="/courses/" className={styles.footerLink}>
                SSC, Railway &amp; Competitive
              </Link>
            </li>
          </ul>
        </div>

        <div className={styles.contactCol}>
          <h3 className={styles.colHeading}>Admissions &amp; Helpdesk</h3>
          <div className={styles.contactStack}>
            <a href={SITE_CONFIG.phoneHref} className={styles.contactItem}>
              <span className={styles.contactLabel}>Phone / WhatsApp</span>
              <span className={styles.contactValue}>{SITE_CONFIG.phone}</span>
            </a>
            <a href={SITE_CONFIG.emailHref} className={styles.contactItem}>
              <span className={styles.contactLabel}>Email Address</span>
              <span className={styles.contactValue}>{SITE_CONFIG.email}</span>
            </a>
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactItem}
            >
              <span className={styles.contactLabel}>Address</span>
              <span className={styles.contactValue}>{SITE_CONFIG.address}</span>
            </a>
            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>Batch Hours</span>
              <span className={styles.contactSub}>{SITE_CONFIG.timings}</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomInner}`}>
          <p>
            © {currentYear} {SITE_CONFIG.name} ({SITE_CONFIG.domain}). All rights
            reserved.
          </p>
          <p className={styles.bottomMotto}>{SITE_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
