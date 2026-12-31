import PageHeader from "@/components/PageHeader";
import ResultsShowcase from "@/components/ResultsShowcase";
import WhyAnujAcademy from "@/components/WhyAnujAcademy";
import ContactBanner from "@/components/ContactBanner";

export const metadata = {
  title: "Results & Student Achievements",
  description:
    "Matric 2024 toppers of Anuj Academy (anujacademy.in): Shahin Kaushar 417, Abhinaw Ashish 406, Aakriti Kumari 387 and 20+ first division results.",
};

export default function ResultsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Matric 2024 Results"
        currentPage="Results"
        title="Proud of Our Matric 2024 Toppers"
        description="Seven toppers and 20+ first division results, earned through NCERT-based classes, regular tests and chapter-wise practice."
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
