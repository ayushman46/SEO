/** Shapes shared by the visibility check (server module, API route and the client component). */

export type CompetitorKind = "business" | "directory";

export interface VisibilityCompetitor {
  title: string;
  /** registrable domain, without www (e.g. "tripadvisor.in") */
  domain: string;
  url: string;
  /** 1-based position in the search results */
  position: number;
  kind: CompetitorKind;
}

export interface VisibilityResult {
  query: string;
  /** ISO timestamp of the search */
  checkedAt: string;
  /** whether the site appears anywhere in the results we fetched */
  found: boolean;
  /** 1-based position of the site's first result, or null */
  position: number | null;
  /** up to 10 other domains, in result order */
  competitors: VisibilityCompetitor[];
}

/** Bounds for the search phrase, after sanitising. */
export const QUERY_MIN = 3;
export const QUERY_MAX = 80;
