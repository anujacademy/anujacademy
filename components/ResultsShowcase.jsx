import Link from "next/link";
import {
  FIRST_DIVISION_COUNT,
  MATRIC_RESULTS_YEAR,
  MATRIC_TOPPERS_2024,
  MATRIC_TOTAL_MARKS,
  RESULTS_HIGHLIGHTS,
  marksPercent,
} from "@/js/siteData";
import styles from "./ResultsShowcase.module.css";

function TopperCard({ topper, rank, featured = false }) {
  const percent = marksPercent(topper.marks);

  return (
    <article className={`${styles.topperCard} ${featured ? styles.featured : ""}`}>
      <span className={styles.rankBadge} aria-label={`Rank ${rank}`}>
        #{rank}
      </span>
      <div className={styles.photoRing}>
        <img
          src={topper.photo}
          alt={`${topper.name}, matric ${MATRIC_RESULTS_YEAR} topper at Anuj Academy`}
          className={styles.photo}
          loading="lazy"
          width={160}
          height={160}
        />
      </div>
      <h3 className={styles.topperName}>{topper.name}</h3>
      <p className={styles.marks}>
        <strong>{topper.marks}</strong>
        <span>/ {MATRIC_TOTAL_MARKS}</span>
      </p>
      <div className={styles.meter} aria-hidden="true">
        <span style={{ width: `${percent}%` }} />
      </div>
      <p className={styles.percent}>{percent}%</p>
    </article>
  );
}

export default function ResultsShowcase({ showMetricsBar = true, compact = false }) {
  const toppers = compact ? MATRIC_TOPPERS_2024.slice(0, 4) : MATRIC_TOPPERS_2024;
  const [first, ...rest] = toppers;

  return (
    <section className="section">
      <div className="container">
        <div className={styles.topRow}>
          <div className="sectionHeader" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Matric Results {MATRIC_RESULTS_YEAR}</span>
            <h2>Our Institution&apos;s Matric Toppers</h2>
            <p>
              Real results from real students. Every score below was earned
              through NCERT-based classes, regular tests and chapter-wise practice
              at Anuj Academy.
            </p>
          </div>
          {compact && (
            <Link href="/results/" className="btnOutline">
              View All Results →
            </Link>
          )}
        </div>

        {showMetricsBar && (
          <div className={styles.statsGrid}>
            {RESULTS_HIGHLIGHTS.map((item) => (
              <div key={item.title} className={styles.statCard}>
                <div className={styles.statMetric}>{item.metric}</div>
                <h3 className={styles.statTitle}>{item.title}</h3>
                <p className={styles.statDetail}>{item.detail}</p>
              </div>
            ))}
          </div>
        )}

        <div className={styles.toppersLayout}>
          <div className={styles.leadColumn}>
            <TopperCard topper={first} rank={1} featured />
            {!compact && (
              <div className={styles.firstDivisionCard}>
                <span className={styles.firstDivisionNumber}>+{FIRST_DIVISION_COUNT}</span>
                <span className={styles.firstDivisionLabel}>First Division Results</span>
                <span className={styles.firstDivisionSub}>Matric {MATRIC_RESULTS_YEAR}</span>
              </div>
            )}
          </div>
          <div className={styles.toppersGrid}>
            {rest.map((topper, index) => (
              <TopperCard key={topper.name} topper={topper} rank={index + 2} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
