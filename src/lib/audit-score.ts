/**
 * Canonical AI visibility score normalization.
 *
 * This module is the single source of truth for turning a raw audit result
 * (from the audit API, a merged multi-batch crawl, or a persisted hosted
 * report) into one internally-consistent result object.
 *
 * It guarantees that:
 *  - the overall score equals the sum of the per-category weighted scores
 *    (no double-rounding drift between the Executive Summary and the
 *    Weighted Category Breakdown),
 *  - every score is a finite integer clamped to 0..100,
 *  - a missing category is flagged explicitly instead of being silently
 *    presented as a genuine zero assessment,
 *  - the band is always derived from the same normalized overall score.
 *
 * The category weights and rating thresholds are unchanged from the original
 * scoring methodology (see src/app/api/geo-audit/route.ts).
 */

export type ScoreBand = "excellent" | "good" | "fair" | "poor" | "critical";
export type CategoryStatus = "excellent" | "good" | "partial" | "weak" | "missing";

export interface NormalizedCategoryDetail {
  key: string;
  label?: string;
  weight: number;
  rawScore: number;
  weightedScore: number;
  maxWeightedScore: number;
  status: CategoryStatus;
  missing?: boolean;
  statusLabel?: string;
  [key: string]: unknown;
}

export const SCORE_MIN = 0;
export const SCORE_MAX = 100;

/** Category weights, keyed by both the audit API short keys and the
 *  long-form keys used by `scoreBreakDown`. Sums to 100. */
export const CATEGORY_WEIGHTS: Record<string, number> = {
  schema: 30,
  structuredData: 30,
  citability: 25,
  aiCitability: 25,
  eeat: 20,
  technical: 10,
  content: 10,
  contentQuality: 10,
  brand: 5,
  brandAuthority: 5,
};

export function isFiniteScore(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

/** Clamp any value to a finite number inside [min, max]. */
export function clampScore(value: unknown, min = SCORE_MIN, max = SCORE_MAX): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

/** Overall band thresholds — unchanged from the audit API. */
export function bandFromScore(score: number): ScoreBand {
  if (score >= 75) return "excellent";
  if (score >= 60) return "good";
  if (score >= 45) return "fair";
  if (score >= 20) return "poor";
  return "critical";
}

/** Per-category status thresholds — unchanged from the audit API. */
export function statusFromScore(score: number): CategoryStatus {
  if (score >= 85) return "excellent";
  if (score >= 65) return "good";
  if (score >= 35) return "partial";
  if (score > 0) return "weak";
  return "missing";
}

export function categoryWeight(key: string, fallback?: unknown): number {
  if (typeof fallback === "number" && Number.isFinite(fallback)) {
    return clampScore(fallback, 0, 100);
  }
  return CATEGORY_WEIGHTS[key] ?? 0;
}

/** Points contributed by a category to the 0..100 overall score. */
export function weightedContribution(rawScore: unknown, weight: unknown): number {
  const raw = clampScore(rawScore);
  const w = clampScore(weight, 0, 100);
  return clampScore(Math.round((raw * w) / 100), 0, 100);
}

export function normalizeCategoryDetail(category: Record<string, unknown>): NormalizedCategoryDetail {
  const key = String(category?.key ?? "");
  const weight = categoryWeight(key, category?.weight);
  const candidate = category?.rawScore;
  const hasRawScore = isFiniteScore(candidate);
  const rawScore = hasRawScore ? clampScore(candidate) : 0;

  return {
    ...category,
    key,
    weight,
    rawScore,
    weightedScore: weightedContribution(rawScore, weight),
    maxWeightedScore: clampScore(weight, 0, 100),
    status: hasRawScore ? statusFromScore(rawScore) : "missing",
    // Explicitly distinguish "not assessed" from "assessed as zero".
    missing: !hasRawScore,
    statusLabel: hasRawScore ? undefined : "Not assessed",
  };
}

/** Overall score = sum of the (already rounded) category contributions.
 *  This removes the double-rounding drift between the overall score and the
 *  category breakdown, while keeping the same weights and raw scores. */
export function overallFromCategories(categories: NormalizedCategoryDetail[]): number {
  if (!Array.isArray(categories) || categories.length === 0) return 0;
  const total = categories.reduce((sum, category) => sum + category.weightedScore, 0);
  return clampScore(Math.round(total));
}

const BREAKDOWN_KEYS: Record<string, string> = {
  schema: "structuredData",
  citability: "aiCitability",
  eeat: "eeat",
  technical: "technical",
  content: "contentQuality",
  brand: "brandAuthority",
};

/** Normalize a full audit result into one internally-consistent object. */
export function normalizeAuditResult<T extends object>(raw: T): T {
  if (!raw || typeof raw !== "object") return raw;

  const source = raw as Record<string, unknown>;
  const result: Record<string, unknown> = { ...source };
  const rawCategories = Array.isArray(source.categoryDetails)
    ? (source.categoryDetails as Record<string, unknown>[])
    : [];
  const categories = rawCategories.map(normalizeCategoryDetail);

  let overallScore: number;
  if (categories.length > 0) {
    overallScore = overallFromCategories(categories);
  } else if (isFiniteScore(source.score)) {
    // Legacy / partial responses without category details: use the reported
    // score rather than inventing a zero.
    overallScore = clampScore(Math.round(source.score));
  } else {
    overallScore = 0;
  }

  result.score = overallScore;
  result.band = bandFromScore(overallScore);

  if (categories.length > 0) {
    result.categoryDetails = categories;
  }

  // Keep the legacy `scoreBreakDown` view consistent, clamped to 0..100.
  const rawBreakdown = source.scoreBreakDown ?? source.scoreBreakdown;
  let breakdown: Record<string, number> | undefined;
  if (rawBreakdown && typeof rawBreakdown === "object" && !Array.isArray(rawBreakdown)) {
    breakdown = {};
    for (const [key, value] of Object.entries(rawBreakdown)) {
      breakdown[key] = clampScore(value);
    }
  }
  if (!breakdown && categories.length > 0) {
    breakdown = {};
    for (const category of categories) {
      breakdown[BREAKDOWN_KEYS[category.key] ?? category.key] = category.rawScore;
    }
  }
  if (breakdown) {
    result.scoreBreakDown = breakdown;
    result.scoreBreakdown = breakdown;
  }

  // Citability: clamp a reported value; otherwise derive it from the same
  // category data so no section shows a contradictory citability figure.
  if (isFiniteScore(source.citability)) {
    result.citability = clampScore(source.citability);
  } else if (categories.length > 0) {
    const rawScoreFor = (key: string) =>
      categories.find(category => category.key === key)?.rawScore ?? 0;
    result.citability = clampScore(
      Math.round(
        rawScoreFor("citability") * 0.55 +
          rawScoreFor("schema") * 0.25 +
          rawScoreFor("content") * 0.2,
      ),
    );
  } else {
    result.citability = clampScore(source.citability);
  }

  return result as T;
}

/**
 * Canonical host used for caching and duplicate detection. Strips the
 * protocol, a leading `www.`, any path/query/hash and a trailing dot so that
 * https://www.example.com, http://example.com/ and example.com all resolve to
 * the same audit and cache entry.
 */
export function canonicalDomain(input: unknown): string {
  const raw = typeof input === "string" ? input.trim() : "";
  if (!raw) return "";

  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(withScheme);
    return url.hostname.toLowerCase().replace(/^www\./, "").replace(/\.$/, "");
  } catch {
    return raw
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .replace(/[#?].*$/, "")
      .replace(/\/.*$/, "")
      .replace(/\.$/, "");
  }
}

export function auditCacheKey(input: unknown): string {
  return `audit-cache-${canonicalDomain(input)}`;
}
