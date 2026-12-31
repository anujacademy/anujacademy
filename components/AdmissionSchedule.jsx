import { ADMISSION_STEPS, BATCH_SCHEDULE } from "@/js/siteData";
import styles from "./AdmissionSchedule.module.css";

export default function AdmissionSchedule() {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className="sectionHeader">
              <span className="eyebrow">How Enrollment Works</span>
              <h2>4-Step Admission Process</h2>
              <p>
                Join with complete confidence—attend live demo sessions before
                confirming your seat.
              </p>
            </div>

            <div className={styles.stepsList}>
              {ADMISSION_STEPS.map((item) => (
                <div key={item.step} className={styles.stepItem}>
                  <span className={styles.stepTag}>{item.step}</span>
                  <div>
                    <h3 className={styles.stepTitle}>{item.title}</h3>
                    <p className={styles.stepDesc}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="sectionHeader">
              <span className="eyebrow">Batch Schedule</span>
              <h2>Morning, Afternoon &amp; Evening Slots</h2>
              <p>
                Flexible batch timings designed to coordinate smoothly with
                school hours and self-study routines.
              </p>
            </div>

            <div className={styles.tableWrap}>
              <table className={styles.scheduleTable}>
                <thead>
                  <tr>
                    <th>Program</th>
                    <th>Timings</th>
                    <th>Schedule</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {BATCH_SCHEDULE.map((row) => (
                    <tr key={row.batch}>
                      <td data-label="Program" className={styles.batchCell}>
                        {row.batch}
                      </td>
                      <td data-label="Timings">{row.timings}</td>
                      <td data-label="Schedule">{row.days}</td>
                      <td data-label="Status">
                        <span className={styles.statusChip}>{row.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
