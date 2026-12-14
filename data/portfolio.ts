import type { ImageSource } from "expo-image";
import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  HighlightStat,
  PortfolioSnapshot,
  Profile,
  ProjectItem,
  SkillCategory,
  SocialLink,
} from "../types/portfolio";

const FORMAL_PORTRAIT = require("../image/formal-picture.jpg") as ImageSource;
const CASUAL_PORTRAIT = require("../image/gab1.jpg") as ImageSource;

function createLightBannerUri(
  title: string,
  subtitle: string,
  accentHex: string,
  tintHex: string,
  badgeText: string
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="50%" stop-color="${tintHex}" />
        <stop offset="100%" stop-color="#E6FFF7" />
      </linearGradient>
      <radialGradient id="orb" cx="85%" cy="20%" r="55%">
        <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.18" />
        <stop offset="100%" stop-color="${accentHex}" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)" />
    <rect width="1200" height="630" fill="url(#orb)" />
    <rect x="44" y="44" width="1112" height="542" rx="28" fill="#FFFFFF" fill-opacity="0.65" stroke="#CFC2D7" stroke-width="2" />
    <rect x="92" y="96" width="320" height="44" rx="22" fill="${tintHex}" stroke="${accentHex}" stroke-width="1.5" />
    <text x="252" y="124" text-anchor="middle" fill="${accentHex}" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="16" font-weight="700" letter-spacing="2">${badgeText}</text>
    <text x="92" y="292" fill="#1F1924" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="50" font-weight="800">${title}</text>
    <text x="92" y="354" fill="#4D4354" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="25" font-weight="500">${subtitle}</text>
    <rect x="92" y="424" width="220" height="6" rx="3" fill="${accentHex}" />
    <text x="92" y="504" fill="#7E7386" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="19" font-weight="600">GABRIELLE WINDSER GOMEZ  •  PORTFOLIO CASE STUDY</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const PROFILE_DATA: Profile = {
  fullName: "Gabrielle Windser Asiado Gomez",
  displayName: "Gabrielle Gomez",
  brandMark: "G",
  brandLabel: "Gabby",
  greetingName: "Gab",
  nicknames: ["Gab", "Gabby", "Windser", "Ser"],
  dateOfBirth: "February 21, 2006",
  age: 20,
  location: "Caloocan City, Metro Manila, Philippines",
  headline:
    "Computer Science Student, Full-Stack & Cross-Platform Developer, and Philippine Army Reservist",
  shortIntro:
    "I’m a Computer Science student at the University of Caloocan City, cross-platform developer (React.js, Expo, Node.js, TypeScript), Data Analytics specialist, and Philippine Army Reservist Platoon Leader—combining technical precision, culinary hospitality, and community leadership.",
  availabilityNote:
    "Open to Computer Science internships, cross-platform React/Expo builds, data analytics projects, event operations, and hospitality collaborations across Metro Manila and beyond.",
  avatarSource: FORMAL_PORTRAIT,
  secondaryPhotoSource: CASUAL_PORTRAIT,
  siteUrl: "https://gabgomez21.github.io/Gabrielle-Windser-Gomez-Portfolio",
};

export const HIGHLIGHTS_DATA: readonly HighlightStat[] = [
  {
    id: "highlight-ojt",
    metric: "80+ hrs",
    eyebrow: "Hospitality",
    title: "Culinary OJT & Service",
    detail: "Hayashi & Bari-Uma • Absorbed into Staff",
    accent: "primary",
  },
  {
    id: "highlight-leadership",
    metric: "3+ Yrs",
    eyebrow: "Operations & Reserve",
    title: "Tech, Ops & Leadership",
    detail: "UCC BSCS • 1301st IB (CAMANAVA) • ACES",
    accent: "tertiary",
  },
  {
    id: "highlight-certs",
    metric: "3",
    eyebrow: "Credentials",
    title: "National & Tech Certs",
    detail: "Data Analytics Essentials & TESDA NC II (x2)",
    accent: "primary",
  },
];

export const SKILLS_DATA: readonly SkillCategory[] = [
  {
    id: "skills-software",
    title: "Software & Development",
    subtitle: "Cross-platform engineering, typed APIs, and analytical tooling",
    accent: "primary",
    skills: [
      "React.js",
      "Expo (React Native)",
      "Node.js",
      "TypeScript",
      "Data Analytics",
    ],
  },
  {
    id: "skills-hospitality",
    title: "Hospitality & Operations",
    subtitle:
      "High-tempo kitchen workflows, guest service, and campus event logistics",
    accent: "tertiary",
    skills: [
      "Culinary Arts",
      "Food & Beverage Service",
      "Housekeeping",
      "Event & Sports Operations",
    ],
  },
  {
    id: "skills-leadership",
    title: "Leadership & Field Skills",
    subtitle: "Squad command, emergency response, and youth community engagement",
    accent: "primary",
    skills: [
      "Tactical First Aid / Combat Medic",
      "Platoon Leadership",
      "Youth Advocacy",
    ],
  },
];

export const EDUCATION_DATA: readonly EducationItem[] = [
  {
    id: "edu-ucc",
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Caloocan City",
    period: "2024 – Present",
    status: "Present",
    description:
      "Pursuing foundational and applied computer science studies with a focus on full-stack web systems, cross-platform mobile engineering, data structures, and analytics.",
    highlights: [
      "Active in campus operations and student association initiatives (ACES)",
      "Supporting university athletics through the Physical Education & Sports Center Development Office",
    ],
  },
  {
    id: "edu-sfti",
    degree: "Senior High School",
    institution: "St. Francis Technical Institute",
    period: "Graduated 2024",
    status: "Graduated 2024",
    description:
      "Completed senior high school technical-vocational and academic preparation, earning national hospitality certifications and real restaurant OJT absorption.",
    highlights: [
      "Completed 80-hour On-the-Job Training at Hayashi and Bari-Uma",
      "Earned TESDA National Certificate II credentials in F&B Services and Housekeeping",
    ],
  },
  {
    id: "edu-chs",
    degree: "Junior High School",
    institution: "Camarin High School",
    period: "Graduated 2022",
    status: "Graduated 2022",
    description:
      "Built core academic discipline, communication skills, and collaborative leadership across school activities.",
    highlights: ["Completed secondary education in Caloocan City"],
  },
  {
    id: "edu-ces",
    degree: "Elementary",
    institution: "Camarin Elementary School",
    period: "Graduated 2018",
    status: "Graduated 2018",
    description:
      "Completed primary schooling with strong grounding in mathematics, reading, and teamwork.",
    highlights: ["Primary education foundation in Camarin, Caloocan City"],
  },
];

export const EXPERIENCE_DATA: readonly ExperienceItem[] = [
  {
    id: "exp-army-reservist",
    role: "Army Reservist (Combat Medic & Platoon Leader)",
    organization: "Philippine Army Reserve Force Command",
    unitOrOffice: "1301st Infantry Battalion (CAMANAVA)",
    period: "MS-2 Res • Class Kampilan",
    category: "military",
    badge: "MS-2 RES • CLASS KAMPILAN",
    summary:
      "Trained in tactical first aid, platoon coordination, and disciplined field readiness under the 1301st Infantry Battalion (CAMANAVA) as a graduate of MS-2 Res, Class Kampilan.",
    highlights: [
      "Graduated Military Science 2 Reserve (MS-2 Res), Class Kampilan",
      "Trained in Tactical First Aid and field casualty stabilization as a Combat Medic",
      "Exercises Platoon Leadership responsibilities coordinating personnel, drills, and formations",
    ],
  },
  {
    id: "exp-pe-sports-office",
    role: "Staff",
    organization:
      "Physical Education Department and Sports Center Development Office",
    unitOrOffice: "Under Sports Director Dr. Jennifer G. Delacruz",
    period: "Campus Operations",
    category: "campus",
    badge: "CAMPUS OPERATIONS",
    summary:
      "Supporting facility scheduling, athletic event logistics, and daily sports center operations under Sports Director Dr. Jennifer G. Delacruz.",
    highlights: [
      "Coordinates event and sports operations across university athletic activities",
      "Supports documentation, participant logistics, and on-ground program execution",
    ],
  },
  {
    id: "exp-aces",
    role: "Operations Committee Member",
    organization: "ACES (Association)",
    unitOrOffice: "Student Organization Operations",
    period: "Active Member",
    category: "campus",
    badge: "ACES OPERATIONS",
    summary:
      "Plans and executes logistical workflows, venue setups, and technical coordination for student association programs and assemblies.",
    highlights: [
      "Manages on-site operational checklists and cross-team coordination",
      "Bridges technical setup and event execution for smooth student engagements",
    ],
  },
  {
    id: "exp-hayashi-bariuma",
    role: "Food Server & Assistant Chef",
    organization: "Hayashi and Bari-Uma",
    unitOrOffice: "Kitchen & Dining Operations",
    period: "Nov – Dec 2023 • 80 hrs OJT",
    category: "hospitality",
    badge: "NOV – DEC 2023 • 80 HRS OJT",
    summary:
      "Completed an 80-hour On-the-Job Training program (November 22 – December 8, 2023) and was absorbed into the regular kitchen and dining staff.",
    highlights: [
      "Completed 80-hour OJT and earned direct staff absorption based on performance",
      "Balanced front-of-house food service with back-of-house assistant chef prep under peak hours",
      "Applied TESDA NC II standards for food safety, presentation, and guest care",
    ],
  },
];

export const CERTIFICATIONS_DATA: readonly CertificationItem[] = [
  {
    id: "cert-data-analytics",
    title: "Data Analytics Essentials Certification",
    issuer: "Technical & Data Analytics Credential",
    dateOrStatus: "Certified",
    category: "tech",
    description:
      "Data collection, structured data cleaning, spreadsheet modeling, SQL fundamentals, and clear visual reporting.",
  },
  {
    id: "cert-tesda-fb",
    title: "TESDA National Certificate II (NC II) in Food and Beverage Services",
    issuer: "Technical Education and Skills Development Authority (TESDA)",
    dateOrStatus: "National Certificate II",
    category: "tesda",
    description:
      "National Certificate II in dining room service, order accuracy, guest hospitality, and professional food handling.",
  },
  {
    id: "cert-tesda-housekeeping",
    title: "TESDA National Certificate II (NC II) in Housekeeping",
    issuer: "Technical Education and Skills Development Authority (TESDA)",
    dateOrStatus: "National Certificate II",
    category: "tesda",
    description:
      "National Certificate II in facility standards, sanitation, room preparation, and hospitality operations.",
  },
  {
    id: "cert-leadership-advocacy",
    title: "Leadership Seminar & Youth Drug Advocacy Seminars",
    issuer: "Youth Leadership & Community Advocacy Programs",
    dateOrStatus: "2025 & December 4, 2026",
    category: "leadership",
    description:
      "Active participant in multi-year community-building seminars focused on youth empowerment, peer leadership, and drug-free advocacy.",
  },
];

export const PROJECTS_DATA: readonly ProjectItem[] = [
  {
    slug: "platoon-readiness-roster",
    title: "Platoon Readiness & Analytics Tracker",
    shortSummary:
      "React.js, TypeScript, and Node.js analytics dashboard for tracking platoon readiness, training attendance, and combat medic supply logs.",
    fullDescription: {
      problem:
        "Tracking platoon attendance, certification statuses, and consumable medical kit supplies across recurring field drills is error-prone when handled on paper logs.",
      architecture:
        "Engineered with a responsive React.js + TypeScript frontend, structured Node.js service endpoints, and an analytics aggregation layer that computes unit readiness percentages and expiring supply alerts.",
      keyFeatures: [
        "Squad-level roster overview with drill attendance and qualification tracking",
        "Combat medic trauma-kit inventory tracker with low-stock threshold alerts",
        "Data Analytics readiness breakdown by unit, training module, and date",
        "Print-ready briefing sheets and CSV export for field inspection",
      ],
      outcome:
        "Translates real platoon leadership and Data Analytics Essentials training into clean, auditable software with instant visibility into operational readiness.",
    },
    category: "tech",
    categoryLabel: "TECH & DATA ANALYTICS",
    techTags: ["React.js", "TypeScript", "Node.js", "Data Analytics"],
    liveUrl: "https://readiness-roster-demo.example.com",
    githubUrl: "https://github.com/GabGomez21/platoon-readiness-roster",
    thumbnail: createLightBannerUri(
      "Platoon Readiness Tracker",
      "React.js • TypeScript • Data Analytics & Medic Inventory",
      "#7800CE",
      "#FBF0FF",
      "TECH & DATA ANALYTICS"
    ),
    year: "2026",
    role: "Lead Frontend & Data Developer",
    featured: true,
  },
  {
    slug: "kitchen-dispatch-pos",
    title: "BistroFlow — Kitchen & Service Dispatch",
    shortSummary:
      "Real-time dining floor and kitchen ticket workflow built with Expo, React.js, Node.js, and TypeScript for high-tempo hospitality teams.",
    fullDescription: {
      problem:
        "During peak restaurant rush hours, miscommunication between dining servers and assistant chefs leads to delayed tickets, missed modifiers, and uneven table turnaround.",
      architecture:
        "Designed as a dual-interface TypeScript system combining a mobile Expo server companion for table order capture and a React.js kitchen display screen backed by a Node.js event-driven API.",
      keyFeatures: [
        "Fast table-side order entry with dietary notes and course-fire sequencing",
        "Color-coded Kitchen Display System (KDS) highlighting elapsed prep time",
        "Shift throughput metrics tracking average ticket time and top menu items",
        "Clean shared TypeScript domain types between mobile, web, and backend services",
      ],
      outcome:
        "Applies firsthand restaurant floor and kitchen experience from Hayashi & Bari-Uma into a pragmatic hospitality tool built with modern TypeScript stacks.",
    },
    category: "culinary",
    categoryLabel: "CULINARY & HOSPITALITY",
    techTags: ["Expo", "React.js", "Node.js", "TypeScript", "Data Analytics"],
    liveUrl: "https://bistroflow-demo.example.com",
    githubUrl: "https://github.com/GabGomez21/bistroflow-kitchen-dispatch",
    thumbnail: createLightBannerUri(
      "BistroFlow Dispatch",
      "Expo • React.js • Node.js Hospitality Operations System",
      "#784700",
      "#FFF7ED",
      "CULINARY & HOSPITALITY"
    ),
    year: "2025",
    role: "Full-Stack Engineer",
    featured: true,
  },
  {
    slug: "campus-sports-ops-hub",
    title: "Sport Center & ACES Ops Hub",
    shortSummary:
      "Cross-platform Expo & Node.js operations app for managing campus sports tournaments, facility bookings, and committee shift schedules.",
    fullDescription: {
      problem:
        "Coordinating university sports events and facility schedules across multiple student committees frequently relies on fragmented spreadsheets and chat threads, creating double-booked venues and unclear staff assignments.",
      architecture:
        "Built as a single Expo Router codebase targeting Web, iOS, and Android with strict TypeScript models, paired with a modular Node.js REST API layer designed around a decoupled repository pattern for clean persistence swaps.",
      keyFeatures: [
        "Unified schedule board for courts, equipment checkouts, and tournament brackets",
        "Role-based operations checklists for ACES committee members and sports center staff",
        "Offline-tolerant mobile shift view with real-time status badges",
        "Exportable post-event attendance and utilization summaries",
      ],
      outcome:
        "Streamlines event logistics inspired by real coordination with the PE Department, Sport Center Development Office, and ACES Association.",
    },
    category: "ops",
    categoryLabel: "OPERATIONS & ACES",
    techTags: ["Expo", "React Native", "TypeScript", "Node.js", "REST API"],
    liveUrl: "https://sports-ops-demo.example.com",
    githubUrl: "https://github.com/GabGomez21/campus-sports-ops-hub",
    thumbnail: createLightBannerUri(
      "Sport Center & ACES Ops",
      "Expo Router • TypeScript • Node.js Scheduling & Logistics",
      "#754A9F",
      "#F3E8FF",
      "OPERATIONS & ACES"
    ),
    year: "2026",
    role: "Full-Stack & Mobile Developer",
    featured: true,
  },
];

export const SOCIAL_LINKS_DATA: readonly SocialLink[] = [
  {
    id: "social-email",
    platform: "email",
    label: "Email",
    handle: "gabrielle.gomez@example.com",
    url: "mailto:gabrielle.gomez@example.com",
    description:
      "Best for internship inquiries, project proposals, and direct correspondence.",
  },
  {
    id: "social-github",
    platform: "github",
    label: "GitHub",
    handle: "github.com/GabGomez21",
    url: "https://github.com/GabGomez21",
    description:
      "Source repositories, Expo apps, React.js interfaces, and Node.js experiments.",
  },
  {
    id: "social-linkedin",
    platform: "linkedin",
    label: "LinkedIn",
    handle: "linkedin.com/in/gabrielle-windser-gomez",
    url: "https://linkedin.com/in/gabrielle-windser-gomez",
    description:
      "Academic milestones, certifications, leadership credentials, and career updates.",
  },
  {
    id: "social-facebook",
    platform: "facebook",
    label: "Facebook",
    handle: "facebook.com/gabrielle.windser.gomez",
    url: "https://facebook.com/gabrielle.windser.gomez",
    description:
      "Community advocacy updates, campus events, and direct messaging.",
  },
];

export const STATIC_PORTFOLIO_SNAPSHOT: PortfolioSnapshot = {
  profile: PROFILE_DATA,
  highlights: HIGHLIGHTS_DATA,
  skills: SKILLS_DATA,
  education: EDUCATION_DATA,
  experience: EXPERIENCE_DATA,
  certifications: CERTIFICATIONS_DATA,
  projects: PROJECTS_DATA,
  socialLinks: SOCIAL_LINKS_DATA,
};
