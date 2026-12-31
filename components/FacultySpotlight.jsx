import { FACULTY_PROFILES } from "@/js/siteData";
import styles from "./FacultySpotlight.module.css";

export default function FacultySpotlight() {
  return (
    <section className="sectionAlt">
      <div className="container">
        <div className="sectionHeader">
          <span className="eyebrow">Faculty &amp; Mentorship</span>
          <h2>Guided by Dedicated Subject Mentors</h2>
          <p>
            Every batch is taught by experienced faculty committed to clear
            explanations, regular notebook feedback, and consistent exam guidance.
          </p>
        </div>

        <div className={styles.facultyGrid}>
          {FACULTY_PROFILES.map((mentor) => (
            <article key={mentor.name} className={styles.facultyCard}>
              <div className={styles.roleTag}>{mentor.experience}</div>
              <h3 className={styles.name}>{mentor.name}</h3>
              <p className={styles.role}>{mentor.role}</p>
              <div className={styles.focusBox}>
                <span className={styles.focusLabel}>Specialization</span>
                <p className={styles.focusText}>{mentor.focus}</p>
              </div>
              <p className={styles.summary}>{mentor.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
