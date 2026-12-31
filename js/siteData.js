export const SITE_CONFIG = {
  name: "Anuj Academy",
  tagline: "Soaring for Success",
  specialization: "Specialized in 9th, 10th, 10+2 & General Competitive Examinations",
  domain: "anujacademy.in",
  siteUrl: "https://anujacademy.in",
  phone: "9576024034",
  phoneFormatted: "+91 95760 24034",
  phoneHref: "tel:+919576024034",
  whatsappHref: "https://wa.me/919576024034",
  email: "anujacademy1@gmail.com",
  emailHref: "mailto:anujacademy1@gmail.com",
  timings: "Monday – Saturday: 6:30 AM to 7:30 PM",
  officeHours: "Sunday Doubt & Test Desk: 8:00 AM to 1:00 PM",
  emblemLogo: "/images/anuj-academy-emblem.png",
  bannerLogo: "/images/anuj-academy-banner.png",
  heroImage: "/images/classroom-hero.jpg",
  mentorshipImage: "/images/mentorship-study.jpg",
  founderImage: "/images/anuj-sir.webp",
  address: "Lakhanipur (Hanuman Mandir)",
  mapsQuery: "Anuj Academy, Lakhanipur, Hanuman Mandir",
};

export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  SITE_CONFIG.mapsQuery
)}`;

export const SOCIAL_LINKS = [
  { id: "youtube", label: "YouTube", handle: "@ANUJACADEMY", href: "https://www.youtube.com/@ANUJACADEMY" },
  { id: "facebook", label: "Facebook", handle: "anujacademy1", href: "https://www.facebook.com/anujacademy1" },
  { id: "instagram", label: "Instagram", handle: "@anujacademy", href: "https://www.instagram.com/anujacademy" },
  { id: "telegram", label: "Telegram", handle: "@anujacademy", href: "https://t.me/anujacademy" },
  { id: "x", label: "X", handle: "@anujacademy", href: "https://x.com/anujacademy" },
  { id: "whatsapp", label: "WhatsApp", handle: "9576024034", href: "https://wa.me/919576024034" },
];

export const NEW_BATCH_NOTICE = {
  title: "New Batch Admission Notice",
  classes: "Class 9th & 10th",
  startDate: "2026-12-21",
  startDateLabel: "Monday, 21 December 2026",
  hindiLine: "का नया बैच सोमवार से प्रारंभ",
  features: [
    "NCERT Based Concept Clarity",
    "Regular Classes & Test Series",
    "Chapter-wise Practice",
    "Board Exam Special Preparation",
    "Experienced & Dedicated Faculty",
  ],
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses/" },
  { label: "About", href: "/about/" },
  { label: "Results", href: "/results/" },
  { label: "Admissions", href: "/admissions/" },
  { label: "Contact", href: "/contact/" },
];

export const KEY_METRICS = [
  { value: "9th – 12th", label: "CBSE & State Board Excellence" },
  { value: "SSC / RRB", label: "General Competitive Batches" },
  { value: "Weekly", label: "OMR & Descriptive Mock Tests" },
  { value: "1-on-1", label: "Dedicated Doubt Clearing Desk" },
];

export const COURSE_CATEGORIES = [
  { id: "all", label: "All Programs" },
  { id: "foundation", label: "Class 9th & 10th" },
  { id: "senior", label: "Class 10+2 (11th & 12th)" },
  { id: "competitive", label: "General Competitive Exams" },
];

export const COURSES = [
  {
    id: "class-9-foundation",
    category: "foundation",
    badge: "Foundation Track",
    title: "Class 9th Foundation Batch",
    subtitle: "Build rock-solid fundamentals in Maths, Science, English & Social Science",
    boards: "CBSE & State Board (Hindi / English Medium)",
    duration: "Full Academic Year + Summer Bridge",
    batchTiming: "Morning 7:00 AM & Evening 4:00 PM",
    subjects: ["Mathematics", "Science (Phy, Chem, Bio)", "English", "Social Studies"],
    highlights: [
      "Line-by-line NCERT concept mastery with chapter workbooks",
      "Bi-weekly unit tests and structured parent progress updates",
      "Early Olympiad, NTSE & logical reasoning orientation",
    ],
  },
  {
    id: "class-10-board-excellence",
    category: "foundation",
    badge: "Board Target",
    title: "Class 10th Board Excellence",
    subtitle: "Complete board syllabus coverage, answer-writing mastery & sample paper drills",
    boards: "CBSE & State Board (Hindi / English Medium)",
    duration: "Full Academic Year + Pre-Board Series",
    batchTiming: "Morning 6:30 AM & Afternoon 3:30 PM",
    subjects: ["Mathematics (Standard/Basic)", "Science", "Social Science", "English"],
    highlights: [
      "Full NCERT + Exemplar + last 10 years PYQ paper bank",
      "3 rounds of Board-pattern Pre-Board exams with step-marking feedback",
      "Dedicated case-study & assertion-reasoning practice sheets",
    ],
  },
  {
    id: "class-12-science-pcm-pcb",
    category: "senior",
    badge: "10+2 Science",
    title: "Class 11th & 12th (10+2) Science",
    subtitle: "Deep conceptual coaching for Physics, Chemistry, Mathematics & Biology",
    boards: "CBSE & State Board (10+2)",
    duration: "1-Year & 2-Year Integrated Batches",
    batchTiming: "Morning 7:30 AM & Evening 4:30 PM",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology", "English"],
    highlights: [
      "Derivation clarity, numerical problem-solving & practical viva prep",
      "Chapter-wise board blueprint tests and formula compendiums",
      "Extra foundation support for CUET, NDA & technical entrance exams",
    ],
  },
  {
    id: "class-12-commerce-arts",
    category: "senior",
    badge: "10+2 Commerce & Arts",
    title: "Class 11th & 12th Commerce & Humanities",
    subtitle: "Structured preparation for Accountancy, Economics, Business Studies & Humanities",
    boards: "CBSE & State Board (10+2)",
    duration: "Full Academic Year",
    batchTiming: "Afternoon 2:30 PM & Evening 5:30 PM",
    subjects: ["Accountancy", "Economics", "Business Studies", "History / Polity"],
    highlights: [
      "Step-by-step ledger, balance sheet & numerical accuracy drills",
      "Structured long-answer presentation & case-based question training",
      "CUET domain subject alignment alongside 10+2 Board readiness",
    ],
  },
  {
    id: "general-competitive-ssc-rrb",
    category: "competitive",
    badge: "Competitive Target",
    title: "SSC, Railway & State Exam Batch",
    subtitle: "Speed, accuracy & exam-hall strategy for CGL, CHSL, MTS, GD, NTPC & Group-D",
    boards: "Hindi & English Bilingual Study Material",
    duration: "6-Month Intensive & Foundation Modules",
    batchTiming: "Morning 8:30 AM & Afternoon 1:00 PM",
    subjects: ["Quantitative Aptitude", "Reasoning", "General Studies & GK", "English"],
    highlights: [
      "Shortcut arithmetic methods paired with strong conceptual logic",
      "Daily speed test drills + weekly full-length OMR / CBT mock tests",
      "Current affairs digest & static GK revision capsules",
    ],
  },
  {
    id: "banking-defence-police",
    category: "competitive",
    badge: "Special Competitive",
    title: "Banking, Defence & State Police",
    subtitle: "Targeted preparation for IBPS, SBI, NDA, CDS, Agniveer & State Police exams",
    boards: "Bilingual Classes & Printed Practice Sets",
    duration: "4-Month & 6-Month Targeted Batches",
    batchTiming: "Morning 10:30 AM & Evening 5:00 PM",
    subjects: ["Data Interpretation", "Verbal & Non-Verbal Reasoning", "GS / Science", "English"],
    highlights: [
      "Time-boxed sectional practice for Prelims and Mains",
      "Previous-year cutoff analysis and accuracy improvement tracking",
      "Personal mentorship for weak-topic recovery every Saturday",
    ],
  },
];

export const METHODOLOGY_PILLARS = [
  {
    number: "01",
    title: "Concept-First Teaching",
    description:
      "Every topic begins from core fundamentals before moving to board-level derivations or competitive exam shortcuts—ensuring zero rote learning.",
  },
  {
    number: "02",
    title: "Weekly Testing & Analytics",
    description:
      "Regular Sunday OMR and subjective evaluations mirror real exam pressure, followed by detailed answer-sheet review and rank feedback.",
  },
  {
    number: "03",
    title: "Small Batches & Doubt Desk",
    description:
      "Limited batch sizes ensure every student gets personal attention, daily homework checks, and dedicated one-on-one doubt sessions.",
  },
  {
    number: "04",
    title: "Bilingual Study Material",
    description:
      "Structured chapter notes, formula booklets, and previous-year question banks crafted in clear, exam-focused language.",
  },
];

export const MATRIC_RESULTS_YEAR = 2024;
export const MATRIC_TOTAL_MARKS = 500;
export const FIRST_DIVISION_COUNT = 20;

export const MATRIC_TOPPERS_2024 = [
  { name: "Shahin Kaushar", marks: 417, photo: "/images/toppers-2024/shahin-kaushar.webp" },
  { name: "Abhinaw Ashish", marks: 406, photo: "/images/toppers-2024/abhinaw-ashish.webp" },
  { name: "Aakriti Kumari", marks: 387, photo: "/images/toppers-2024/aakriti-kumari.webp" },
  { name: "Rakesh Kumar Yadav", marks: 385, photo: "/images/toppers-2024/rakesh-kumar-yadav.webp" },
  { name: "Ujjawal Kumar", marks: 370, photo: "/images/toppers-2024/ujjawal-kumar.webp" },
  { name: "Gudiya Kumari", marks: 312, photo: "/images/toppers-2024/gudiya-kumari.webp" },
  { name: "Vishal Kumar", marks: 272, photo: "/images/toppers-2024/vishal-kumar.webp" },
];

export function marksPercent(marks) {
  return Math.round((marks / MATRIC_TOTAL_MARKS) * 1000) / 10;
}

export const RESULTS_HIGHLIGHTS = [
  {
    metric: "417",
    title: "Highest Matric Score",
    detail: `Shahin Kaushar topped our ${MATRIC_RESULTS_YEAR} matric batch with 417 marks.`,
  },
  {
    metric: "4",
    title: "Students Scored 380+",
    detail: "Shahin, Abhinaw, Aakriti and Rakesh all crossed 380 marks.",
  },
  {
    metric: `${FIRST_DIVISION_COUNT}+`,
    title: "First Division Results",
    detail: `More than ${FIRST_DIVISION_COUNT} students secured first division in matric ${MATRIC_RESULTS_YEAR}.`,
  },
  {
    metric: String(MATRIC_RESULTS_YEAR),
    title: "Matric Toppers",
    detail: "Results earned through NCERT-based teaching, regular tests and chapter-wise practice.",
  },
];

export const FACULTY_PROFILES = [
  {
    name: "Anuj Sir",
    role: "Founder & Director",
    experience: "MA Geography, B.Ed",
    focus: "Class 9th & 10th Board Preparation and General Competitive Exams",
    summary:
      "Leads every batch with NCERT-based concept clarity, regular tests and chapter-wise practice. Get better guidance, achieve greater success.",
    photo: "/images/anuj-sir.webp",
  },
  {
    name: "Science & 10+2 Faculty Wing",
    role: "Physics, Chemistry & Biology Mentors",
    experience: "Board & Entrance Specialists",
    focus: "NCERT Mastery, Lab Concepts & Numerical Drills",
    summary:
      "Dedicated subject specialists focusing on conceptual depth, neat diagram presentation, and board marking schemes.",
  },
  {
    name: "Competitive Exam & GS Wing",
    role: "Reasoning, English & General Studies Team",
    experience: "Exam Strategy Coaches",
    focus: "SSC, Railway, Banking, Defence & State Exams",
    summary:
      "Focused on speed-building techniques, current affairs synthesis, and full-length mock test post-mortem analysis.",
  },
];

export const ADMISSION_STEPS = [
  {
    step: "Step 01",
    title: "Call or Submit Enquiry",
    description:
      "Reach out on 9576024034, email anujacademy1@gmail.com, or fill the quick admission enquiry form online.",
  },
  {
    step: "Step 02",
    title: "Attend Free Demo Classes",
    description:
      "Experience 3 days of live classroom teaching in your preferred batch (9th, 10th, 10+2, or Competitive) before enrolling.",
  },
  {
    step: "Step 03",
    title: "Baseline Assessment & Batch Fit",
    description:
      "A friendly diagnostic check helps mentors place you in the right pace group and identify foundational gaps early.",
  },
  {
    step: "Step 04",
    title: "Begin Your Study Plan",
    description:
      "Receive your printed chapter modules, test calendar, and weekly mentorship schedule to soar toward your target score.",
  },
];

export const BATCH_SCHEDULE = [
  {
    batch: "Class 9th Foundation",
    timings: "7:00 AM – 8:30 AM | 4:00 PM – 5:30 PM",
    days: "Mon to Sat (Sunday Test)",
    status: "Admissions Open",
  },
  {
    batch: "Class 10th Board Target",
    timings: "6:30 AM – 8:15 AM | 3:30 PM – 5:15 PM",
    days: "Mon to Sat (Sunday Pre-Board)",
    status: "New Batch Starting",
  },
  {
    batch: "Class 11th & 12th (10+2)",
    timings: "7:30 AM – 10:00 AM | 4:30 PM – 7:00 PM",
    days: "Mon to Sat (Weekly Subjective)",
    status: "Admissions Open",
  },
  {
    batch: "General Competitive (SSC / RRB / Police)",
    timings: "8:30 AM – 11:00 AM | 1:00 PM – 3:30 PM",
    days: "Mon to Sat (Daily Speed Drill)",
    status: "Admissions Open",
  },
];

export const FAQS = [
  {
    id: "faq-classes",
    question: "Which classes and exams does Anuj Academy offer coaching for?",
    answer:
      "Anuj Academy specializes in Class 9th, Class 10th, Class 11th & 12th (10+2 Science, Commerce & Humanities), and General Competitive Examinations including SSC (CGL, CHSL, MTS, GD), Railway (RRB NTPC, Group D), Banking, Defence, and State Police exams.",
  },
  {
    id: "faq-demo",
    question: "Can students attend demo classes before taking admission?",
    answer:
      "Yes! Students can attend free demo classes to experience our teaching style, study notes, and classroom environment. Call 9576024034 or submit the enquiry form on the Admissions page to book your slot.",
  },
  {
    id: "faq-medium",
    question: "Are classes available for both Hindi and English medium students?",
    answer:
      "Yes, our faculty teaches in clear bilingual explanations and provides structured notes supporting both CBSE (English medium) and State Board (Hindi/English medium) students.",
  },
  {
    id: "faq-tests",
    question: "How are student progress and test scores tracked?",
    answer:
      "We conduct regular weekly unit tests, OMR speed drills for competitive batches, and full board-pattern pre-boards for Class 10th and 12th. Parents receive timely feedback on attendance and test performance.",
  },
  {
    id: "faq-contact",
    question: "How can I contact Anuj Academy for fee structure and batch timings?",
    answer:
      "You can call or WhatsApp directly at 9576024034, or email us at anujacademy1@gmail.com. Our team will share the latest batch timings and transparent fee details.",
  },
];

/**
 * Wording for the batch notice relative to a given date (YYYY-MM-DD strings compare safely).
 */
export function batchStatus(notice, today = new Date().toISOString().slice(0, 10)) {
  if (today < notice.startDate) {
    return { started: false, label: `Starts ${notice.startDateLabel}` };
  }
  return { started: true, label: `Started ${notice.startDateLabel} · Admissions still open` };
}
