import { useEffect, useState } from "react";
import { portfolioHandler } from "../services/portfolioHandler";
import type { PortfolioSnapshot, ProjectItem } from "../types/portfolio";

export interface UsePortfolioResult {
  data: PortfolioSnapshot | null;
  loading: boolean;
  error: string | null;
}

export interface UseProjectResult {
  project: ProjectItem | null;
  loading: boolean;
  error: string | null;
}

/**
 * Reads the full portfolio dataset through `portfolioHandler`.
 *
 * - In `"static"` mode, initializes synchronously via `getInitialSnapshot()` so
 *   Expo Router static HTML export (`npx expo export --platform web`) renders
 *   complete content immediately with zero loading flash.
 * - In `"database"` mode, fetches asynchronously through the repository Promises
 *   with standard loading and error state management.
 */
export function usePortfolio(): UsePortfolioResult {
  const initialSnapshot = portfolioHandler.getInitialSnapshot();

  const [data, setData] = useState<PortfolioSnapshot | null>(initialSnapshot);
  const [loading, setLoading] = useState<boolean>(initialSnapshot === null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (portfolioHandler.sourceMode === "static" && initialSnapshot !== null) {
      return;
    }

    let isMounted = true;

    async function loadPortfolio(): Promise<void> {
      try {
        setLoading(true);
        setError(null);

        const [
          profile,
          highlights,
          skills,
          education,
          experience,
          certifications,
          projects,
          socialLinks,
        ] = await Promise.all([
          portfolioHandler.getProfile(),
          portfolioHandler.getHighlights(),
          portfolioHandler.getSkills(),
          portfolioHandler.getEducation(),
          portfolioHandler.getExperience(),
          portfolioHandler.getCertifications(),
          portfolioHandler.getProjects(),
          portfolioHandler.getSocialLinks(),
        ]);

        if (isMounted) {
          setData({
            profile,
            highlights,
            skills,
            education,
            experience,
            certifications,
            projects,
            socialLinks,
          });
        }
      } catch (err: unknown) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load portfolio data."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void loadPortfolio();

    return () => {
      isMounted = false;
    };
  }, [initialSnapshot]);

  return { data, loading, error };
}

/**
 * Fetches a single project by slug through `portfolioHandler`.
 * Hydrates synchronously in static mode for pre-rendered `/projects/[slug]` routes.
 */
export function useProject(slug: string | undefined): UseProjectResult {
  const initialProject = slug
    ? portfolioHandler.getInitialProjectBySlug(slug)
    : null;

  const [project, setProject] = useState<ProjectItem | null>(initialProject);
  const [loading, setLoading] = useState<boolean>(
    Boolean(slug) && initialProject === null && portfolioHandler.sourceMode !== "static"
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setProject(null);
      setLoading(false);
      return;
    }

    if (portfolioHandler.sourceMode === "static") {
      setProject(portfolioHandler.getInitialProjectBySlug(slug));
      setLoading(false);
      setError(null);
      return;
    }

    let isMounted = true;

    async function loadProject(projectSlug: string): Promise<void> {
      try {
        setLoading(true);
        setError(null);
        const found = await portfolioHandler.getProjectBySlug(projectSlug);
        if (isMounted) {
          setProject(found);
        }
      } catch (err: unknown) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load project details."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void loadProject(slug);

    return () => {
      isMounted = false;
    };
  }, [slug]);

  return { project, loading, error };
}
