import PageHeader from "@/components/PageHeader";
import ResultsShowcase from "@/components/ResultsShowcase";
import WhyAnujAcademy from "@/components/WhyAnujAcademy";
import ContactBanner from "@/components/ContactBanner";

export const metadata = {
  title: "Results & Student Achievements",
  description:
    "See student results, board toppers in Class 10th and 12th, and competitive exam selections at Anuj Academy (anujacademy.in).",
};

export default function ResultsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Results & Track Record"
        currentPage="Results"
        title="Consistent Excellence in Boards & Competitive Exams"
        description="Behind every high percentage and exam selection is a disciplined routine of concept lectures, weekly OMR/subjective tests, and timely doubt resolution."
      />
      <ResultsShowcase showMetricsBar={true} compact={false} />
      <WhyAnujAcademy />
      <ContactBanner
        heading="Start Your Preparation With Anuj Academy"
        subtext="Call 9576024034 or email anujacademy1@gmail.com to book your 3-day free demo class."
      />
    </>
  );
}
