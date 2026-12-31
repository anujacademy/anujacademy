import PageHeader from "@/components/PageHeader";
import CourseCatalog from "@/components/CourseCatalog";
import AdmissionSchedule from "@/components/AdmissionSchedule";
import ContactBanner from "@/components/ContactBanner";

export const metadata = {
  title: "Courses & Batches (9th, 10th, 10+2 & Competitive)",
  description:
    "Explore Anuj Academy batches for Class 9th, 10th Boards, Class 11th & 12th (10+2) Science/Commerce, and SSC, Railway, Banking & State Competitive Examinations. Call 9576024034.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Courses & Curriculum"
        currentPage="Courses"
        title="Specialized Coaching for Boards & Competitive Exams"
        description="Filter by your class or target examination to inspect subjects, weekly test plans, and morning/evening batch slots."
      />
      <CourseCatalog showSearch={true} />
      <AdmissionSchedule />
      <ContactBanner
        heading="Need Help Choosing the Right Batch?"
        subtext="Call 9576024034 or email anujacademy1@gmail.com to speak with a subject mentor and schedule a free demo class."
      />
    </>
  );
}
