import Link from "next/link";
import { KEY_METRICS, SITE_CONFIG } from "@/js/siteData";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroContent}>
          <div className={styles.bannerLockup}>
            <img
              src={SITE_CONFIG.bannerLogo}
              alt="Anuj Academy — Soaring for Success — Specialized in 9th, 10th, 10+2 & General Competitive Examinations"
              className={styles.heroBannerLogo}
            />
          </div>

          <h1 className={styles.heroTitle}>
            Focused Coaching for{" "}
            <span className={styles.accentText}>9th, 10th, 10+2</span> &amp;
            Competitive Examinations
          </h1>

          <p className={styles.heroLead}>
            At <strong>{SITE_CONFIG.name}</strong>, students build deep
            conceptual clarity from NCERT fundamentals, sharpen exam speed with
            weekly OMR and board mock tests, and receive personal mentorship from
            day one.
          </p>

          <div className={styles.heroCtas}>
            <Link
              id="hero-explore-courses"
              href="/courses/"
              className="btnPrimary"
            >
              Explore All Courses
            </Link>
            <a
              id="hero-call-now"
              href={SITE_CONFIG.phoneHref}
              className="btnSecondary"
            >
              Call {SITE_CONFIG.phone}
            </a>
            <Link
              id="hero-book-demo"
              href="/admissions/"
              className="btnOutline"
            >
              Book Free Demo Class
            </Link>
          </div>

          <div className={styles.directStrip}>
            <span>
              Email:{" "}
              <a href={SITE_CONFIG.emailHref} className={styles.inlineLink}>
                {SITE_CONFIG.email}
              </a>
            </span>
            <span aria-hidden="true">•</span>
            <span>{SITE_CONFIG.timings}</span>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.imageFrame}>
            <img
              src={SITE_CONFIG.heroImage}
              alt="Classroom mentoring session at Anuj Academy"
              className={styles.classroomPhoto}
            />
            <div className={styles.emblemOverlay}>
              <img
                src={SITE_CONFIG.emblemLogo}
                alt="Anuj Academy Crest"
                width={56}
                height={56}
                className={styles.overlayEmblem}
              />
              <div>
                <div className={styles.overlayTitle}>{SITE_CONFIG.name}</div>
                <div className={styles.overlaySub}>
                  9th • 10th • 10+2 • Competitive
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.metricsStrip}>
        <div className={`container ${styles.metricsGrid}`}>
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className={styles.metricItem}>
              <div className={styles.metricValue}>{metric.value}</div>
              <div className={styles.metricLabel}>{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
