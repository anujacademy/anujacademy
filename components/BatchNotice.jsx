import Link from "next/link";
import { NEW_BATCH_NOTICE, SITE_CONFIG, batchStatus } from "@/js/siteData";
import styles from "./BatchNotice.module.css";

export default function BatchNotice() {
  const notice = NEW_BATCH_NOTICE;
  const status = batchStatus(notice);

  return (
    <section className={styles.wrapper} aria-labelledby="batch-notice-title">
      <div className={`container ${styles.card}`}>
        <div className={styles.content}>
          <span className={styles.tag}>📢 {notice.title}</span>
          <h2 id="batch-notice-title" className={styles.heading}>
            {notice.classes} <span className={styles.highlight}>New Batch</span>
          </h2>
          <p className={styles.hindi} lang="hi">
            {notice.hindiLine}
          </p>
          <p className={styles.date}>
            <span className={styles.dateDot} aria-hidden="true" />
            {status.label}
          </p>
          <ul className={styles.features}>
            {notice.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <div className={styles.actions}>
            <Link href="/admissions/" className="btnPrimary">
              Enroll Now
            </Link>
            <a href={SITE_CONFIG.phoneHref} className={styles.callLink}>
              Call {SITE_CONFIG.phone}
            </a>
          </div>
        </div>

        <div className={styles.mentor}>
          <img
            src={SITE_CONFIG.founderImage}
            alt="Anuj Sir, founder of Anuj Academy"
            className={styles.mentorPhoto}
            width={240}
            height={300}
            loading="lazy"
          />
          <div className={styles.mentorCaption}>
            <strong>Anuj Sir</strong>
            <span>MA Geography, B.Ed</span>
          </div>
          <p className={styles.address}>📍 {SITE_CONFIG.address}</p>
        </div>
      </div>
    </section>
  );
}
