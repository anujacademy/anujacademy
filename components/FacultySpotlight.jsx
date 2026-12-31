import { FACULTY_PROFILES } from "@/js/siteData";
import styles from "./FacultySpotlight.module.css";

export default function FacultySpotlight() {
  const founder = FACULTY_PROFILES.find((mentor) => mentor.photo);
  const otherMentors = FACULTY_PROFILES.filter((mentor) => mentor !== founder);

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

        {founder && (
          <article className={styles.founderCard}>
            <div className={styles.founderPhotoWrap}>
              <img
                src={founder.photo}
                alt={`${founder.name}, ${founder.role} of Anuj Academy`}
                className={styles.founderPhoto}
                width={400}
                height={500}
              />
            </div>
            <div className={styles.founderBody}>
              <div className={styles.roleTag}>{founder.experience}</div>
              <h3 className={styles.founderName}>{founder.name}</h3>
              <p className={styles.role}>{founder.role}</p>
              <div className={styles.focusBox}>
                <span className={styles.focusLabel}>Specialization</span>
                <p className={styles.focusText}>{founder.focus}</p>
              </div>
              <p className={styles.summary}>{founder.summary}</p>
            </div>
          </article>
        )}

        <div className={styles.facultyGrid}>
          {otherMentors.map((mentor) => (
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
