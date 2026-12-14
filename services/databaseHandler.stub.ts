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

export interface DatabaseHandlerConfig {
  /**
   * Base REST API URL, Supabase project URL, or GraphQL endpoint.
   * Example: process.env.EXPO_PUBLIC_API_BASE_URL
   */
  apiBaseUrl: string;
  /**
   * Public anonymous key or read-only token (never store private DB secrets in client bundles).
   * Example: process.env.EXPO_PUBLIC_API_KEY
   */
  publicApiKey?: string;
}

/**
 * Future Database / API Handler Skeleton.
 *
 * Implements the exact same `PortfolioDataHandler` interface as `StaticPortfolioHandler`
 * with zero external database dependencies installed today.
 *
 * When you are ready to connect PostgreSQL/Supabase, Firebase, or a custom REST API:
 * 1. Implement the `fetchJson` helper or swap in your SDK client (e.g., `@supabase/supabase-js`).
 * 2. Map your database rows/documents into the strictly typed interfaces in `types/portfolio.ts`.
 * 3. Flip `DATA_SOURCE_MODE` to `"database"` in `services/portfolioHandler.ts`.
 *
 * No UI screen (`app/*.tsx`) or component (`components/*.tsx`) needs to be rewritten.
 */
export class DatabasePortfolioHandler implements PortfolioDataHandler {
  public readonly sourceMode: DataSourceMode = "database";
  private readonly config: DatabaseHandlerConfig;

  constructor(config: DatabaseHandlerConfig) {
    this.config = config;
  }

  private async request<T>(endpoint: string): Promise<T> {
    const baseUrl = this.config.apiBaseUrl.replace(/\/+$/, "");
    const headers: Record<string, string> = {
      Accept: "application/json",
    };

    if (this.config.publicApiKey) {
      headers.Authorization = `Bearer ${this.config.publicApiKey}`;
    }

    const response = await fetch(`${baseUrl}${endpoint}`, { headers });

    if (!response.ok) {
      throw new Error(
        `DatabasePortfolioHandler request failed (${response.status}) for ${endpoint}`
      );
    }

    return (await response.json()) as T;
  }

  public async getProfile(): Promise<Profile> {
    // Example (Supabase): const { data, error } = await supabase.from("profile").select("*").single();
    // Example (REST API): return this.request<Profile>("/api/portfolio/profile");
    return this.request<Profile>("/api/portfolio/profile");
  }

  public async getHighlights(): Promise<readonly HighlightStat[]> {
    return this.request<HighlightStat[]>("/api/portfolio/highlights");
  }

  public async getSkills(): Promise<readonly SkillCategory[]> {
    return this.request<SkillCategory[]>("/api/portfolio/skills");
  }

  public async getEducation(): Promise<readonly EducationItem[]> {
    return this.request<EducationItem[]>("/api/portfolio/education");
  }

  public async getExperience(): Promise<readonly ExperienceItem[]> {
    return this.request<ExperienceItem[]>("/api/portfolio/experience");
  }

  public async getCertifications(): Promise<readonly CertificationItem[]> {
    return this.request<CertificationItem[]>("/api/portfolio/certifications");
  }

  public async getProjects(): Promise<readonly ProjectItem[]> {
    return this.request<ProjectItem[]>("/api/portfolio/projects");
  }

  public async getProjectBySlug(slug: string): Promise<ProjectItem | null> {
    // Example (Supabase):
    // const { data } = await supabase.from("projects").select("*").eq("slug", slug).maybeSingle();
    // return data;
    return this.request<ProjectItem | null>(
      `/api/portfolio/projects/${encodeURIComponent(slug)}`
    );
  }

  public async getProjectSlugs(): Promise<string[]> {
    const projects = await this.getProjects();
    return projects.map((project) => project.slug);
  }

  public async getSocialLinks(): Promise<readonly SocialLink[]> {
    return this.request<SocialLink[]>("/api/portfolio/social-links");
  }

  public getInitialSnapshot(): PortfolioSnapshot | null {
    // Remote databases fetch asynchronously; returning null signals `usePortfolio` to load via Promises.
    return null;
  }

  public getInitialProjectBySlug(_slug: string): ProjectItem | null {
    return null;
  }
}
