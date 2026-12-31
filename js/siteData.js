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

export const RESULTS_HIGHLIGHTS = [
  {
    metric: "95%+",
    title: "Board Distinction Ratio",
    detail: "Consistent 90%+ & 95%+ subject scores across Class 10th & 12th Board examinations.",
  },
  {
    metric: "30+",
    title: "Weekly Test Series",
    detail: "Full-syllabus mock tests and unit assessments conducted every academic session.",
  },
  {
    metric: "100%",
    title: "Syllabus Completion",
    detail: "Structured academic calendar finishes coursework 2 months early for revision.",
  },
  {
    metric: "4 Tracks",
    title: "Unified Coaching Hub",
    detail: "Dedicated mentors for 9th, 10th, 10+2 and General Competitive Examinations.",
  },
];

export const TOPPER_STORIES = [
  {
    name: "Aarav Sharma",
    program: "Class 10th Board Batch",
    achievement: "96.4% Aggregate (99 in Mathematics)",
    quote:
      "The pre-board test series and step-by-step NCERT revision sheets removed all exam fear. Every single doubt was solved the same day.",
  },
  {
    name: "Priya Verma",
    program: "Class 12th (10+2) Science",
    achievement: "94.8% in PCM Boards",
    quote:
      "Physics numericals and Organic Chemistry mechanisms became my strongest scoring areas thanks to regular practice sheets at Anuj Academy.",
  },
  {
    name: "Rohit Kumar",
    program: "General Competitive Batch",
    achievement: "Qualified SSC CHSL & Railway Tier-I",
    quote:
      "Weekly speed tests taught me how to manage time under pressure. The Quantitative Aptitude and Reasoning shortcuts saved crucial minutes.",
  },
  {
    name: "Neha Kumari",
    program: "Class 9th & 10th Foundation",
    achievement: "95.2% in Class 10th Boards",
    quote:
      "Joining in Class 9th gave me a huge head start. Teachers checked our notebooks weekly and guided us on how to present board answers cleanly.",
  },
];

export const FACULTY_PROFILES = [
  {
    name: "Anuj Sir",
    role: "Founder & Senior Mathematics Mentor",
    experience: "10+ Years Teaching Experience",
    focus: "Class 9th–12th Mathematics & Competitive Quantitative Aptitude",
    summary:
      "Known for breaking complex algebraic, calculus, and arithmetic problems into intuitive visual steps that build lasting confidence.",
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
