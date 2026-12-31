import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/tokens.css";
import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_CONFIG } from "@/js/siteData";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline} | 9th, 10th, 10+2 & Competitive Coaching`,
    template: `%s | ${SITE_CONFIG.name} (${SITE_CONFIG.domain})`,
  },
  description:
    "Anuj Academy (anujacademy.in) offers specialized coaching for Class 9th, 10th, 10+2 (11th & 12th) Boards and General Competitive Examinations (SSC, Railway, Banking, Defence). Call 9576024034 or email anujacademy1@gmail.com.",
  openGraph: {
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.specialization,
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
