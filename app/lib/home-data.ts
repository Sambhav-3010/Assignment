import { asset } from "./assets";

export type StatItem = {
  value: string;
  label: string;
  icon?: string;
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

export type EngageSlide = {
  name: string;
  subtitle: string;
  image: string;
  features: { iconType: string; title: string; description: string }[];
};

export type TestimonialItem = {
  text: string;
  author: string;
  role: string;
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

export type PlacementLogo = {
  src: string;
  name: string;
};

export const placementLogos: PlacementLogo[] = [
  { src: asset("/assets/images/main/0.png"), name: "Ola" },
  { src: asset("/assets/images/main/1.png"), name: "eInfochips" },
  { src: asset("/assets/images/main/2.png"), name: "HDFC Bank" },
  { src: asset("/assets/images/main/3.png"), name: "IBM" },
  { src: asset("/assets/images/main/4.png"), name: "IndusInd Bank" },
  { src: asset("/assets/images/main/5.png"), name: "Infosys" },
  { src: asset("/assets/images/main/6.png"), name: "TCS" },
  { src: asset("/assets/images/main/7.png"), name: "Capgemini" },
];

export const companionFeatures: string[] = [
  "Literature Review: Identifies and organizes relevant studies.",
  "Data Analysis: Extracts insights from large datasets.",
  "Collaborative Research: Streamlines collaboration and resource sharing.",
  "Plagiarism Detection: Ensures authenticity by preventing plagiarism.",
];

export const testimonials: TestimonialItem[] = [
  {
    text: "My presentation and communication skills developed by hosting several events under GIT's E-cell, Techfest and Cultural fest.",
    author: "Priya Sharma",
    role: "B.Tech CSE, 2024",
  },
  {
    text: "Whatever I am today, whatever I have achieved, is due to GIIT and its faculties.",
    author: "Rohan Patel",
    role: "MBA, 2023",
  },
  {
    text: "GIIT provides excellent opportunities for mastering technical skills.",
    author: "Ananya Gupta",
    role: "B.Tech IT, 2024",
  },
  {
    text: "Got opportunities to lead and represent at multiple cultural and technical events.",
    author: "Vikram Singh",
    role: "B.Sc CS, 2023",
  },
  {
    text: "Proud to be part of GIIT Techfest team and enhance technical abilities.",
    author: "Sneha Desai",
    role: "B.Tech ECE, 2024",
  },
  {
    text: "The college environment helped me become confident and future ready.",
    author: "Arjun Mehta",
    role: "BBA, 2023",
  },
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
    title: "Smart Attendance",
    description:
      "Meet the future of attendance. Our AI-powered system syncs student records automatically, updates data in real time, and ensures flawless accuracy so teachers can focus on outcomes, not admin work.",
    image: asset("/assets/images/main/smart/attendance.webp"),
  },
  {
    title: "Smart Canteen",
    description:
      "Experience a smarter way to dine with AI-powered shelves! Browse menus, place orders, and make payments seamlessly—all in one place. Say goodbye to long waits and order errors, and hello to effortless convenience.",
    image: "https://gandhinagaruniversity.online/assets/images/main/smart/canteen.webp",
  },
  {
    title: "Smart Library",
    description:
      "Discover a smarter library experience! Our AI-powered counselors help you find books, journals, and resources—even if you can't recall the exact title or author. Learning just got easier and more intuitive!",
    image: "https://gandhinagaruniversity.online/assets/images/main/smart/library.webp",
  },
];

export const engageSlides: EngageSlide[] = [
  {
    name: "Iraaj",
    subtitle: "Helpful Humanoid",
    image: asset("/assets/images/main/iraaj.webp"),
    features: [
      {
        iconType: "user",
        title: "Interactive Student Guide",
        description:
          "Humanoid design for answering queries, providing directions, and assisting with campus-related information.",
      },
      {
        iconType: "shield",
        title: "Campus Safety",
        description:
          "Real-time AI-powered monitoring, analysis, and response to enhance security.",
      },
      {
        iconType: "settings",
        title: "Operational Support",
        description:
          "Streamlines campus efficiency by addressing and managing operational scenarios effectively.",
      },
    ],
  },
  {
    name: "Saaha",
    subtitle: "A.I. Counsellor",
    image: asset("/assets/images/main/saaha.webp"),
    features: [
      {
        iconType: "chart",
        title: "Personalized Career Guidance",
        description:
          "Analyzes individual learning patterns, preferences, and goals, offering tailored advice for career and university programs.",
      },
      {
        iconType: "globe",
        title: "Comprehensive and Accessible",
        description:
          "Provides 24/7 availability through counseling rooms or web browsers, offering precise and up-to-date information.",
      },
      {
        iconType: "heart",
        title: "Mental Health Support",
        description:
          "Monitors well-being and offers confidential resources and strategies to maintain mental health.",
      }
    ],
  },
  {
    name: "Aaja",
    subtitle: "Immersive Holographic Display",
    image: asset("/assets/images/main/saha%201%20(2).webp"),
    features: [
      {
        iconType: "cube",
        title: "3D Holographic Learning",
        description:
          "Brings concepts to life with visually engaging holographic displays, making complex subjects easier to understand.",
      },
      {
        iconType: "hand",
        title: "Immersive Interaction",
        description:
          "Allows students to interact with holograms, fostering curiosity and enhancing comprehension through hands-on engagement.",
      },
      {
        iconType: "video-camera",
        title: "Remote Accessibility",
        description:
          "Allows remote students to attend virtually as holograms, bridging the gap between distance and in-person learning.",
      }
    ],
  },
];
