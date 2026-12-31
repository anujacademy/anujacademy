import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import FacultySpotlight from "@/components/FacultySpotlight";
import WhyAnujAcademy from "@/components/WhyAnujAcademy";
import ContactBanner from "@/components/ContactBanner";
import { SITE_CONFIG } from "@/js/siteData";
import styles from "./about.module.css";

export const metadata = {
  title: "About Anuj Academy & Faculty",
  description:
    "Learn about Anuj Academy's mission — Soaring for Success — our teaching methodology, faculty mentors, and commitment to 9th, 10th, 10+2 and competitive exam aspirants.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Anuj Academy"
        currentPage="About"
        title="Building Strong Foundations, Soaring for Success"
        description="Anuj Academy is committed to disciplined classroom teaching, individual attention, and measurable academic growth across school boards and government exam preparation."
      />

      <section className="section">
        <div className={`container ${styles.aboutGrid}`}>
          <div className={styles.storyCol}>
            <span className="eyebrow">Our Mission &amp; Identity</span>
            <h2>Why Students Trust Anuj Academy</h2>
            <p>
              Whether a student is stepping into high school in{" "}
              <strong>Class 9th</strong>, aiming for top merit in{" "}
              <strong>Class 10th &amp; 10+2 (12th) Boards</strong>, or preparing
              for <strong>General Competitive Examinations</strong> like SSC,
              Railway, Banking, and State Police, success depends on two things:
              rock-solid fundamentals and consistent testing.
            </p>
            <p>
              At <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}), we
              keep our batches focused so teachers know every student by name,
              check notebooks regularly, and resolve doubts the very same day.
            </p>
            <div className={styles.quickLinks}>
              <Link href="/courses/" className="btnPrimary">
                Browse All Courses
              </Link>
              <Link href="/contact/" className="btnOutline">
                Contact Faculty ({SITE_CONFIG.phone})
              </Link>
            </div>
          </div>

          <div className={styles.identityCol}>
            <div className={styles.crestCard}>
              <img
                src={SITE_CONFIG.emblemLogo}
                alt="Anuj Academy Official Crest"
                width={150}
                height={150}
                className={styles.crestImage}
              />
              <h3>{SITE_CONFIG.name}</h3>
              <p className={styles.motto}>{SITE_CONFIG.tagline}</p>
              <p className={styles.spec}>{SITE_CONFIG.specialization}</p>
              <div className={styles.crestContact}>
                <span>Phone: {SITE_CONFIG.phone}</span>
                <span>Email: {SITE_CONFIG.email}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FacultySpotlight />
      <WhyAnujAcademy />
      <ContactBanner />
    </>
  );
}
