import PageHeader from "@/components/PageHeader";
import AdmissionSchedule from "@/components/AdmissionSchedule";
import BatchNotice from "@/components/BatchNotice";
import EnquiryForm from "@/components/EnquiryForm";
import FaqSection from "@/components/FaqSection";
import { SITE_CONFIG } from "@/js/siteData";
import styles from "./admissions.module.css";

export const metadata = {
  title: "Admissions & Batch Schedule",
  description:
    "Apply for admission or book a free demo class at Anuj Academy for Class 9th, 10th, 10+2 and General Competitive Examinations. Call 9576024034.",
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Admissions Open"
        currentPage="Admissions"
        title="Join Upcoming Morning, Afternoon & Evening Batches"
        description="Attend 3 free demo classes before enrolling. Reserve your seat online or speak directly with our admissions desk at 9576024034."
      />

      <BatchNotice />
      <AdmissionSchedule />

      <section className="sectionAlt">
        <div className={`container ${styles.enquiryGrid}`}>
          <div className={styles.infoColumn}>
            <span className="eyebrow">Direct Counseling Desk</span>
            <h2>Have Questions About Fees or Syllabus?</h2>
            <p>
              Our academic counselor helps parents and students choose the right
              track based on current school timings, board syllabus (CBSE / State
              Board), or competitive exam target date.
            </p>

            <div className={styles.contactCards}>
              <a href={SITE_CONFIG.phoneHref} className={styles.contactBox}>
                <span className={styles.boxLabel}>Call Admissions Desk</span>
                <span className={styles.boxValue}>{SITE_CONFIG.phone}</span>
              </a>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactBox}
              >
                <span className={styles.boxLabel}>WhatsApp Counselling</span>
                <span className={styles.boxValue}>{SITE_CONFIG.phone}</span>
              </a>
              <a href={SITE_CONFIG.emailHref} className={styles.contactBox}>
                <span className={styles.boxLabel}>Official Email</span>
                <span className={styles.boxValue}>{SITE_CONFIG.email}</span>
              </a>
            </div>
          </div>

          <div>
            <EnquiryForm />
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
