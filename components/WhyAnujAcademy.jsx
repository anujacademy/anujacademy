import Link from "next/link";
import { METHODOLOGY_PILLARS, SITE_CONFIG } from "@/js/siteData";
import styles from "./WhyAnujAcademy.module.css";

export default function WhyAnujAcademy() {
  return (
    <section className="sectionAlt">
      <div className={`container ${styles.layoutGrid}`}>
        <div className={styles.visualSide}>
          <div className={styles.photoCard}>
            <img
              src={SITE_CONFIG.mentorshipImage}
              alt="One-on-one doubt solving and guided test review at Anuj Academy"
              className={styles.photo}
            />
            <div className={styles.photoCaption}>
              <span className={styles.captionAccent}>Personal Mentorship</span>
              <p>
                Daily doubt-clearing desk and guided test-paper analysis for
                every board and competitive batch.
              </p>
            </div>
          </div>

          <div className={styles.ctaBox}>
            <div>
              <h3>Not sure which batch fits you?</h3>
              <p>Talk directly with our faculty on {SITE_CONFIG.phone}.</p>
            </div>
            <Link href="/about/" className="btnSecondary">
              About Our Approach
            </Link>
          </div>
        </div>

        <div className={styles.pillarsSide}>
          <div className="sectionHeader">
            <span className="eyebrow">Why Anuj Academy</span>
            <h2>Discipline, Conceptual Clarity &amp; Exam Temperament</h2>
            <p>
              Our teaching system turns syllabus pressure into steady weekly
              progress—whether preparing for Class 10th/12th Boards or
              competitive selections.
            </p>
          </div>

          <div className={styles.pillarsGrid}>
            {METHODOLOGY_PILLARS.map((pillar) => (
              <div key={pillar.number} className={styles.pillarCard}>
                <span className={styles.pillarNumber}>{pillar.number}</span>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={styles.pillarDesc}>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
