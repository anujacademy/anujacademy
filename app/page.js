import HeroSection from "@/components/HeroSection";
import BatchNotice from "@/components/BatchNotice";
import CourseCatalog from "@/components/CourseCatalog";
import WhyAnujAcademy from "@/components/WhyAnujAcademy";
import ResultsShowcase from "@/components/ResultsShowcase";
import FaqSection from "@/components/FaqSection";
import ContactBanner from "@/components/ContactBanner";

export const metadata = {
  title: "Anuj Academy — Soaring for Success | 9th, 10th, 10+2 & Competitive Exams",
  description:
    "Official website of Anuj Academy (anujacademy.in). Specialized coaching for Class 9th, 10th, 10+2 Boards and General Competitive Examinations. Call 9576024034.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BatchNotice />
      <CourseCatalog showSearch={false} limit={4} />
      <WhyAnujAcademy />
      <ResultsShowcase showMetricsBar={true} compact={true} />
      <FaqSection />
      <ContactBanner />
    </>
  );
}
