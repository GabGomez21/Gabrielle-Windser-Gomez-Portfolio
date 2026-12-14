import type { ImageSource } from "expo-image";

export type DataSourceMode = "static" | "database";

export type AccentTone = "primary" | "tertiary";

export type ExperienceCategory = "military" | "campus" | "hospitality";

export type CertificationCategory = "tech" | "tesda" | "leadership";

export type ProjectCategory = "tech" | "culinary" | "ops";

export type SocialPlatform = "email" | "github" | "linkedin" | "facebook";

export interface Profile {
  fullName: string;
  displayName: string;
  brandMark: string;
  brandLabel: string;
  greetingName: string;
  nicknames: readonly string[];
  dateOfBirth: string;
  age: number;
  location: string;
  headline: string;
  shortIntro: string;
  availabilityNote: string;
  avatarSource: ImageSource;
  secondaryPhotoSource: ImageSource;
  siteUrl: string;
}

export interface HighlightStat {
  id: string;
  metric: string;
  eyebrow: string;
  title: string;
  detail: string;
  accent: AccentTone;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: AccentTone;
  skills: readonly string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  description: string;
  highlights: readonly string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  unitOrOffice?: string;
  period: string;
  category: ExperienceCategory;
  badge: string;
  summary: string;
  highlights: readonly string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  dateOrStatus: string;
  category: CertificationCategory;
  description: string;
}

export interface ProjectCaseStudy {
  problem: string;
  architecture: string;
  keyFeatures: readonly string[];
  outcome: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortSummary: string;
  fullDescription: ProjectCaseStudy;
  category: ProjectCategory;
  categoryLabel: string;
  techTags: readonly string[];
  liveUrl: string;
  githubUrl: string;
  thumbnail: string;
  year: string;
  role: string;
  featured: boolean;
}

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  handle: string;
  url: string;
  description: string;
}

export interface PortfolioSnapshot {
  profile: Profile;
  highlights: readonly HighlightStat[];
  skills: readonly SkillCategory[];
  education: readonly EducationItem[];
  experience: readonly ExperienceItem[];
  certifications: readonly CertificationItem[];
  projects: readonly ProjectItem[];
  socialLinks: readonly SocialLink[];
}

/**
 * Decoupled Repository Contract.
 * Every UI screen and hook reads data exclusively through this interface so
 * swapping StaticPortfolioHandler for DatabasePortfolioHandler requires zero UI edits.
 */
export interface PortfolioDataHandler {
  readonly sourceMode: DataSourceMode;
  getProfile(): Promise<Profile>;
  getHighlights(): Promise<readonly HighlightStat[]>;
  getSkills(): Promise<readonly SkillCategory[]>;
  getEducation(): Promise<readonly EducationItem[]>;
  getExperience(): Promise<readonly ExperienceItem[]>;
  getCertifications(): Promise<readonly CertificationItem[]>;
  getProjects(): Promise<readonly ProjectItem[]>;
  getProjectBySlug(slug: string): Promise<ProjectItem | null>;
  getProjectSlugs(): Promise<string[]>;
  getSocialLinks(): Promise<readonly SocialLink[]>;
  /**
   * Synchronous hydration helpers used by StaticPortfolioHandler so Expo Router
   * Static Site Generation (SSG) renders complete HTML with zero loading flashes.
   * Async database handlers return `null` here and resolve data via Promises.
   */
  getInitialSnapshot(): PortfolioSnapshot | null;
  getInitialProjectBySlug(slug: string): ProjectItem | null;
}
