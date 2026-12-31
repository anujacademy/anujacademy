import Link from "next/link";
import { RESULTS_HIGHLIGHTS, TOPPER_STORIES } from "@/js/siteData";
import styles from "./ResultsShowcase.module.css";

export default function ResultsShowcase({ showMetricsBar = true, compact = false }) {
  const stories = compact ? TOPPER_STORIES.slice(0, 2) : TOPPER_STORIES;

  return (
    <section className="section">
      <div className="container">
        <div className={styles.topRow}>
          <div className="sectionHeader" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Outcomes &amp; Student Voices</span>
            <h2>Proven Results Across Boards &amp; Competitive Exams</h2>
            <p>
              Consistent high scores and confident selections built on weekly
              evaluation and honest mentorship.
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

        <div className={styles.storiesGrid}>
          {stories.map((story) => (
            <blockquote key={story.name} className={styles.storyCard}>
              <div className={styles.achievementPill}>{story.achievement}</div>
              <p className={styles.quote}>&ldquo;{story.quote}&rdquo;</p>
              <footer className={styles.authorFooter}>
                <span className={styles.authorName}>{story.name}</span>
                <span className={styles.authorProgram}>{story.program}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
