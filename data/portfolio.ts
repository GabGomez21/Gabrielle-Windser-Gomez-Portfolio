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

function createSvgBannerUri(
  title: string,
  subtitle: string,
  accentHex: string,
  badgeText: string
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#020617" />
        <stop offset="55%" stop-color="#0f172a" />
        <stop offset="100%" stop-color="#1e293b" />
      </linearGradient>
      <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.28" />
        <stop offset="100%" stop-color="${accentHex}" stop-opacity="0.02" />
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)" />
    <rect x="40" y="40" width="1120" height="550" rx="28" fill="none" stroke="#1e293b" stroke-width="2" />
    <circle cx="1020" cy="140" r="210" fill="url(#glow)" />
    <circle cx="180" cy="520" r="170" fill="url(#glow)" />
    <rect x="88" y="96" width="260" height="44" rx="22" fill="#0f172a" stroke="${accentHex}" stroke-width="2" />
    <text x="218" y="124" text-anchor="middle" fill="${accentHex}" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="18" font-weight="700" letter-spacing="2">${badgeText}</text>
    <text x="88" y="295" fill="#f8fafc" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="52" font-weight="800">${title}</text>
    <text x="88" y="358" fill="#94a3b8" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="26" font-weight="500">${subtitle}</text>
    <line x1="88" y1="440" x2="420" y2="440" stroke="${accentHex}" stroke-width="4" stroke-linecap="round" />
    <text x="88" y="510" fill="#64748b" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="20" font-weight="600">GABRIELLE WINDSER GOMEZ  •  PORTFOLIO CASE STUDY</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function createAvatarPlaceholderUri(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="avatarBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0f172a" />
        <stop offset="100%" stop-color="#020617" />
      </linearGradient>
      <linearGradient id="ring" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#10b981" />
        <stop offset="100%" stop-color="#f59e0b" />
      </linearGradient>
    </defs>
    <rect width="512" height="512" rx="96" fill="url(#avatarBg)" />
    <circle cx="256" cy="256" r="204" fill="none" stroke="url(#ring)" stroke-width="6" stroke-dasharray="12 10" opacity="0.65" />
    <circle cx="256" cy="256" r="172" fill="#0f172a" stroke="#1e293b" stroke-width="3" />
    <text x="256" y="272" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="112" font-weight="800" letter-spacing="4">GG</text>
    <text x="256" y="330" text-anchor="middle" fill="#34d399" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="22" font-weight="700" letter-spacing="4">BSCS • RESERVIST</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const PROFILE_DATA: Profile = {
  fullName: "Gabrielle Windser Asiado Gomez",
  displayName: "Gabrielle Windser Gomez",
  greetingName: "Gab",
  nicknames: ["Gab", "Gabby", "Windser", "Ser"],
  dateOfBirth: "February 21, 2006",
  age: 20,
  location: "Caloocan City, Metro Manila, Philippines",
  headline:
    "Computer Science Student, Full-Stack & Cross-Platform Developer, and Philippine Army Reservist",
  shortIntro:
    "A disciplined Computer Science student and cross-platform developer building web and mobile applications with React.js, Expo, Node.js, and TypeScript—combining technical problem-solving with hands-on leadership, hospitality experience, and service as a Philippine Army Reservist.",
  availabilityNote:
    "Open to software engineering internships, cross-platform freelance builds, and campus/community technical collaborations.",
  avatarUri: createAvatarPlaceholderUri(),
  siteUrl: "https://gabgomez21.github.io/Gabrielle-Windser-Gomez-Portfolio",
};

export const HIGHLIGHTS_DATA: readonly HighlightStat[] = [
  {
    id: "highlight-bscs",
    eyebrow: "Academics",
    title: "BS Computer Science",
    detail: "University of Caloocan City (2024 – Present)",
    accent: "emerald",
  },
  {
    id: "highlight-reserve",
    eyebrow: "Military Reserve",
    title: "Philippine Army Reservist",
    detail: "1301st Infantry Battalion (CAMANAVA) • Class Kampilan",
    accent: "amber",
  },
  {
    id: "highlight-certs",
    eyebrow: "Credentials",
    title: "TESDA NC II & Analytics",
    detail: "Data Analytics Essentials, F&B Services & Housekeeping NC II",
    accent: "emerald",
  },
];

export const SKILLS_DATA: readonly SkillCategory[] = [
  {
    id: "skills-software",
    title: "Software & Development",
    subtitle: "Cross-platform engineering, typed APIs, and analytical tooling",
    accent: "emerald",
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
    subtitle: "High-tempo kitchen workflows, guest service, and campus event logistics",
    accent: "amber",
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
    accent: "amber",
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
    status: "Current",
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
    status: "Completed",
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
    status: "Completed",
    description:
      "Built core academic discipline, communication skills, and collaborative leadership across school activities.",
    highlights: ["Completed secondary education in Caloocan City"],
  },
  {
    id: "edu-ces",
    degree: "Elementary",
    institution: "Camarin Elementary School",
    period: "Graduated 2018",
    status: "Completed",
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
    period: "MS-2 Res Graduate • Class Kampilan",
    category: "military",
    badge: "Military Service",
    summary:
      "Trained and serving under the 1301st Infantry Battalion (CAMANAVA) as a Combat Medic and Platoon Leader, upholding unit readiness, discipline, and tactical emergency care.",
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
    period: "University of Caloocan City",
    category: "campus",
    badge: "Campus Office",
    summary:
      "Assisting in daily sports center operations, event scheduling, facility coordination, and athletic program logistics under Sports Director Dr. Jennifer G. Delacruz.",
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
    badge: "Operations",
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
    period: "OJT Nov 22 – Dec 8, 2023 • Absorbed into Staff",
    category: "hospitality",
    badge: "Hospitality",
    summary:
      "Absorbed into regular staff following an 80-hour On-the-Job Training (November 22, 2023 – December 8, 2023), contributing across both dining service and kitchen preparation.",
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
      "Foundational training in data cleaning, structured analysis, metric interpretation, and turning raw operational datasets into clear decisions.",
  },
  {
    id: "cert-tesda-fb",
    title: "TESDA National Certificate II (NC II) in Food and Beverage Services",
    issuer: "Technical Education and Skills Development Authority (TESDA)",
    dateOrStatus: "National Certificate II",
    category: "tesda",
    description:
      "Nationally accredited competency covering dining room preparation, guest table service, order accuracy, and professional hospitality standards.",
  },
  {
    id: "cert-tesda-housekeeping",
    title: "TESDA National Certificate II (NC II) in Housekeeping",
    issuer: "Technical Education and Skills Development Authority (TESDA)",
    dateOrStatus: "National Certificate II",
    category: "tesda",
    description:
      "Nationally accredited certification validating systematic facility sanitation, room preparation, inventory care, and safety compliance.",
  },
  {
    id: "cert-leadership-advocacy",
    title: "Leadership Seminar & Youth Drug Advocacy Seminars",
    issuer: "Youth Leadership & Community Advocacy Programs",
    dateOrStatus: "2025 & December 4, 2026",
    category: "leadership",
    description:
      "Participated in multi-year leadership formation and youth drug prevention advocacy seminars focused on community resilience, peer mentorship, and civic accountability.",
  },
];

export const PROJECTS_DATA: readonly ProjectItem[] = [
  {
    slug: "campus-sports-ops-hub",
    title: "Campus Sports & Event Operations Hub",
    shortSummary:
      "Cross-platform Expo & Node.js operations app for managing campus tournaments, facility bookings, and staff shift assignments.",
    fullDescription: {
      problem:
        "Coordinating university sports events and facility schedules across multiple student committees frequently relies on fragmented spreadsheets and chat threads, creating double-booked venues and unclear staff assignments.",
      architecture:
        "Built as a single Expo Router codebase targeting Web, iOS, and Android with strict TypeScript models, paired with a modular Node.js REST API layer designed around a decoupled repository pattern for clean persistence swaps.",
      keyFeatures: [
        "Unified schedule board for courts, equipment checkouts, and tournament brackets",
        "Role-based operations checklists for committee members and sports center staff",
        "Offline-tolerant mobile shift view with real-time status badges",
        "Exportable post-event attendance and utilization summaries",
      ],
      outcome:
        "Demonstrates end-to-end cross-platform delivery—reducing manual schedule reconciliation and showcasing a scalable architecture ready for live campus deployment.",
    },
    techTags: ["Expo", "React Native", "TypeScript", "Node.js", "REST API"],
    liveUrl: "https://sports-ops-demo.example.com",
    githubUrl: "https://github.com/gabrielle-gomez/campus-sports-ops-hub",
    thumbnail: createSvgBannerUri(
      "Campus Sports Ops Hub",
      "Expo Router • TypeScript • Node.js Scheduling & Logistics",
      "#10b981",
      "CROSS-PLATFORM APP"
    ),
    year: "2026",
    role: "Full-Stack & Mobile Developer",
    featured: true,
  },
  {
    slug: "platoon-readiness-roster",
    title: "Platoon Readiness & Medic Supply Tracker",
    shortSummary:
      "React.js and TypeScript command dashboard for tracking training attendance, tactical first-aid kit inventory, and readiness analytics.",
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
        "Translates real platoon leadership and combat medic field discipline into clean, auditable software with instant visibility into operational readiness.",
    },
    techTags: ["React.js", "TypeScript", "Node.js", "Data Analytics"],
    liveUrl: "https://readiness-roster-demo.example.com",
    githubUrl: "https://github.com/gabrielle-gomez/platoon-readiness-roster",
    thumbnail: createSvgBannerUri(
      "Platoon Readiness Tracker",
      "React.js • TypeScript • Data Analytics & Medic Inventory",
      "#f59e0b",
      "LEADERSHIP & ANALYTICS"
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
        "Applies firsthand restaurant floor and kitchen experience into a pragmatic, resilient hospitality tool built with modern JavaScript and TypeScript stacks.",
    },
    techTags: ["Expo", "React.js", "Node.js", "TypeScript", "Data Analytics"],
    liveUrl: "https://bistroflow-demo.example.com",
    githubUrl: "https://github.com/gabrielle-gomez/bistroflow-kitchen-dispatch",
    thumbnail: createSvgBannerUri(
      "BistroFlow Dispatch",
      "Expo • React.js • Node.js Hospitality Operations System",
      "#34d399",
      "FULL-STACK SYSTEM"
    ),
    year: "2025",
    role: "Full-Stack Engineer",
    featured: true,
  },
];

export const SOCIAL_LINKS_DATA: readonly SocialLink[] = [
  {
    id: "social-email",
    platform: "email",
    label: "Email",
    handle: "gabrielle.gomez.dev@example.com",
    url: "mailto:gabrielle.gomez.dev@example.com",
    description: "Best for internship inquiries, project proposals, and direct correspondence.",
  },
  {
    id: "social-github",
    platform: "github",
    label: "GitHub",
    handle: "github.com/GabGomez21",
    url: "https://github.com/GabGomez21",
    description: "Source repositories, Expo apps, React.js interfaces, and Node.js experiments.",
  },
  {
    id: "social-linkedin",
    platform: "linkedin",
    label: "LinkedIn",
    handle: "linkedin.com/in/gabrielle-windser-gomez",
    url: "https://linkedin.com/in/gabrielle-windser-gomez",
    description: "Academic milestones, certifications, leadership credentials, and career updates.",
  },
  {
    id: "social-facebook",
    platform: "facebook",
    label: "Facebook",
    handle: "facebook.com/gabrielle.windser.gomez",
    url: "https://facebook.com/gabrielle.windser.gomez",
    description: "Community advocacy updates, campus events, and direct messaging.",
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
