import {
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  HIGHLIGHTS_DATA,
  PROFILE_DATA,
  PROJECTS_DATA,
  SKILLS_DATA,
  SOCIAL_LINKS_DATA,
  STATIC_PORTFOLIO_SNAPSHOT,
} from "../data/portfolio";
import type {
  CertificationItem,
  DataSourceMode,
  EducationItem,
  ExperienceItem,
  HighlightStat,
  PortfolioDataHandler,
  PortfolioSnapshot,
  Profile,
  ProjectItem,
  SkillCategory,
  SocialLink,
} from "../types/portfolio";
import { DatabasePortfolioHandler } from "./databaseHandler.stub";

/**
 * Single configuration toggle controlling the portfolio's active data source.
 * Keep as `"static"` for standalone zero-backend operation & instant SSG builds.
 * Switch to `"database"` once `DatabasePortfolioHandler` is connected to your API/DB.
 */
export const DATA_SOURCE_MODE: DataSourceMode = "static";

/**
 * Active standalone handler reading directly from `data/portfolio.ts`.
 * Exposes Promise-based methods matching the async database contract while also
 * supporting synchronous initial hydration for flicker-free Static Site Generation.
 */
export class StaticPortfolioHandler implements PortfolioDataHandler {
  public readonly sourceMode: DataSourceMode = "static";

  public async getProfile(): Promise<Profile> {
    return PROFILE_DATA;
  }

  public async getHighlights(): Promise<readonly HighlightStat[]> {
    return HIGHLIGHTS_DATA;
  }

  public async getSkills(): Promise<readonly SkillCategory[]> {
    return SKILLS_DATA;
  }

  public async getEducation(): Promise<readonly EducationItem[]> {
    return EDUCATION_DATA;
  }

  public async getExperience(): Promise<readonly ExperienceItem[]> {
    return EXPERIENCE_DATA;
  }

  public async getCertifications(): Promise<readonly CertificationItem[]> {
    return CERTIFICATIONS_DATA;
  }

  public async getProjects(): Promise<readonly ProjectItem[]> {
    return PROJECTS_DATA;
  }

  public async getProjectBySlug(slug: string): Promise<ProjectItem | null> {
    return PROJECTS_DATA.find((project) => project.slug === slug) ?? null;
  }

  public async getProjectSlugs(): Promise<string[]> {
    return PROJECTS_DATA.map((project) => project.slug);
  }

  public async getSocialLinks(): Promise<readonly SocialLink[]> {
    return SOCIAL_LINKS_DATA;
  }

  public getInitialSnapshot(): PortfolioSnapshot {
    return STATIC_PORTFOLIO_SNAPSHOT;
  }

  public getInitialProjectBySlug(slug: string): ProjectItem | null {
    return PROJECTS_DATA.find((project) => project.slug === slug) ?? null;
  }
}

function createPortfolioHandler(mode: DataSourceMode): PortfolioDataHandler {
  if (mode === "database") {
    return new DatabasePortfolioHandler({
      apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL ?? "",
      publicApiKey: process.env.EXPO_PUBLIC_API_KEY,
    });
  }

  return new StaticPortfolioHandler();
}

/**
 * Single exported repository instance consumed by hooks and routes.
 */
export const portfolioHandler: PortfolioDataHandler =
  createPortfolioHandler(DATA_SOURCE_MODE);
