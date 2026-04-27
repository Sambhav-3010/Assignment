import { asset } from "./assets";

export type StatItem = {
  value: string;
  label: string;
};

export type SupportCard = {
  title: string;
  body: string;
};

export type SmartSlide = {
  title: string;
  description: string;
  image: string;
};

export const stats: StatItem[] = [
  { value: "2546+", label: "Students" },
  { value: "15 Acre", label: "Infrastructure" },
  { value: "175+", label: "Consultancy" },
  { value: "95+", label: "Courses" },
];

export const placements: string[] = [
  "IndusInd Bank",
  "Infosys",
  "TCS",
  "Accenture",
  "Wipro",
  "Capgemini",
];

export const companionFeatures: string[] = [
  "Literature Review: Identifies and organizes relevant studies.",
  "Data Analysis: Extracts insights from large datasets.",
  "Collaborative Research: Streamlines collaboration and resource sharing.",
  "Plagiarism Detection: Ensures authenticity by preventing plagiarism.",
];

export const testimonials: string[] = [
  "My presentation and communication skills developed by hosting several events under GIT's E-cell, Techfest and Cultural fest.",
  "Whatever I am today, whatever I have achieved, is due to GIIT and its faculties.",
  "GIIT provides excellent opportunities for mastering technical skills.",
  "Got opportunities to lead and represent at multiple cultural and technical events.",
  "Proud to be part of GIIT Techfest team and enhance technical abilities.",
  "The college environment helped me become confident and future ready.",
];

export const supportCards: SupportCard[] = [
  {
    title: "Adaptive Learning Tools",
    body: "Personalized learning paths tailored to strengths and goals.",
  },
  {
    title: "Intelligent Tutoring System",
    body: "Instant support and concept clarity with smart tutoring.",
  },
  {
    title: "24/7 Virtual Assistance",
    body: "Always-on support for queries, resources, and academics.",
  },
  {
    title: "Virtual Mentorship",
    body: "Connect with professionals and mentors on your path.",
  },
  {
    title: "Innovation Boost",
    body: "Encourages creativity through challenges and practical work.",
  },
  {
    title: "Placements Assistance",
    body: "Prepare for interviews and discover relevant opportunities.",
  },
];

export const smartSlides: SmartSlide[] = [
  {
    title: "Smart Class",
    description:
      "Our Smart Class solution integrates AI-driven features into the LMS, empowering teachers to create content at their own pace and refine teaching methods. It simplifies smart content design, allowing educators to focus on enhancing student learning.",
    image: asset("/assets/images/main/smart/class.webp"),
  },
  {
    title: "Smart Library",
    description:
      "Discover a smarter library experience. Our AI-powered counselors help you find books, journals, and resources, even when you cannot recall the exact title or author. Learning becomes faster and more intuitive.",
    image: asset("/assets/images/main/smart/library.webp"),
  },
  {
    title: "Smart Attendance",
    description:
      "Meet the future of attendance. Our AI-powered system syncs student records automatically, updates data in real time, and ensures flawless accuracy so teachers can focus on outcomes, not admin work.",
    image: asset("/assets/images/main/smart/attendance.webp"),
  },
];
