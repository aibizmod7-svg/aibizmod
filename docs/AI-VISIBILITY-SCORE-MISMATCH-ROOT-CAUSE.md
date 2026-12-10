# AI Visibility Score Mismatch — Root Cause Analysis

**Scope:** AI Visibility Audit Report for `pmspace.ai`, `spacecapture.ai`, `spacenexus.net`
**Date:** 2026-12-09
**Status:** Root cause confirmed, fix implemented (see `AI-VISIBILITY-SCORE-FIX-IMPLEMENTATION.md`)

## 1. Symptom

On the live audit report (`/ai-visibility-audit-report`), the large hero score ring
disagreed with the Executive Summary score and the Weighted Category Breakdown for
the same audit. For example:

| Domain             | Hero ring | Executive Summary / category sum |
|--------------------|-----------|----------------------------------|
| pmspace.ai         | 83        | ~61–73 (computed)                |
| spacecapture.ai    | 80        | ~55–70 (computed)                |
| spacenexus.net     | computed  | computed                         |

`spacenexus.net` (not in the hardcoded map) always matched, which is the control
case that points at a domain-specific override.

## 2. Primary root cause — hardcoded per-domain hero override

A frontend rendering regression caused the hero ring to display a **hardcoded
"product score"** per domain instead of the real computed audit score, while every
other section kept using the computed result.

### Evidence (git history)

- `acc4066` — *"feat: enhance geo-audit API with crawling capabilities and detailed
  audit results"* introduced the `PRODUCT_SCORE_BY_DOMAIN` map in
  `src/app/ai-visibility-audit-report/page.tsx`:

  ```ts
  const PRODUCT_SCORE_BY_DOMAIN: Record<string, number> = {
    "spacecapture.ai": 80,
    "spacelean.ai": 80,
    "spacecrm.net": 80,
    "space-sign.ai": 81,
    "pmspace.ai": 83,
    "spacehr.net": 82,
    "aibizmod.com": 85,
  };
  ```

- `afd5425` — *"feat: update audit report to include configured product score and
  improve band color logic"* changed the hero to prefer that map and relabeled it as
  the audit score, **and removed the separate disclaimer box** that had explained the
  configured score was different from the live audit:

  ```diff
  -          const band = BAND_META[result.band] || BAND_META.poor;
  +          const heroScore = configuredProductScore ?? result.score;
  +          const heroBandKey = heroScore >= 75 ? "excellent" : ...
  +          const heroBand = BAND_META[heroBandKey] || BAND_META.poor;
  -                    {configuredProductScore === null ? "AI Visibility Score" : "Live Audit Score"}
  +                    {configuredProductScore === null ? "AI Visibility Score" : "AIBizmod Product Score"}
  -                    <ScoreRing score={result.score} size={200} />
  +                    <ScoreRing score={heroScore} size={200} />
  ```

After `afd5425`, `configuredProductScore` was rendered as the primary "AI Visibility
Score" with no disclaimer, while `Executive Summary` (line ~2116) and `Weighted
Category Breakdown` (line ~2260) still read the real `result.score` /
`result.categoryDetails`. The hero and the rest of the report therefore described two
different numbers.

### Why only some domains

The override applied only to domains present in `PRODUCT_SCORE_BY_DOMAIN`.
`spacenexus.net` was absent, so `configuredProductScore` was `null` and the hero fell
back to `result.score` — which is why it matched.

## 3. Secondary root cause — double-rounding drift

Independently of the hardcoded map, the computed overall score and the per-category
breakdown were rounded in different orders:

- **Backend / batch merge** computed overall as
  `round(Σ rawScore × weight / 100)` (round once at the end).
- **Category breakdown** displayed each `weightedScore = round(rawScore × weight / 100)`
  and the UI implied they should sum to the overall.

Because of the differing rounding order, the sum of the displayed category points can
differ from the displayed overall by **±1–3** even for the auto-computed domains. This
is a genuine calculation-consistency defect (not a methodology change), so it is fixed
by making the overall the sum of the already-rounded category contributions.

See `src/app/ai-visibility-audit-report/page.tsx` `mergeAuditBatches` (~line 440) and
`src/app/api/geo-audit/route.ts` `calculateOverallScore` (~line 2101).

## 4. Contributing factor — non-canonical audit cache keys

The session cache was keyed by the raw domain string:

```ts
sessionStorage.setItem(`audit-cache-${cleaned}`, ...)
```

so `pmspace.ai`, `www.pmspace.ai`, and `https://www.pmspace.ai/` could be stored under
different keys. A stale entry for one spelling could be replayed while the report was
opened with another, making the mismatch appear intermittent across refreshes.

## 5. Affected files

| File | Role in the defect |
|------|--------------------|
| `src/app/ai-visibility-audit-report/page.tsx` | `PRODUCT_SCORE_BY_DOMAIN` hardcode; `heroScore`/`heroBandKey` override; removed disclaimer; `mergeAuditBatches` round-of-sum; non-canonical cache key. |
| `src/app/audit/[reportId]/AuditReportClient.tsx` | Persisted viewer trusted DB `report.score` over the report's own `result.score`/`categoryDetails`, so historical rows could show a different overall than their own category breakdown. |
| `src/app/api/geo-audit/route.ts` | Source of the scoring methodology (unchanged); overall computed by round-of-sum. |
| `src/components/sections/AIVisibilityHero.tsx` | Separate homepage hero with its own `scoreBreakDown` key mapping (out of scope, documented as remaining issue). |

## 6. Before / after behavior

| Aspect | Before | After |
|--------|--------|-------|
| Hero ring (mapped domains) | `PRODUCT_SCORE_BY_DOMAIN[domain]` (e.g. 83) | Computed `result.score` |
| Hero ring (unmapped domains) | Computed `result.score` | Computed `result.score` |
| Hero label for mapped domains | "AIBizmod Product Score" | "AI Visibility Score" |
| Disclaimer box | Removed in `afd5425` | Not reintroduced (no second score displayed) |
| Exec Summary vs category sum | ±1–3 drift | Exactly equal (sum of rounded contributions) |
| Band source | Hero recomputed its own thresholds | Single normalized `result.band` |
| Cache key | Raw domain string | Canonical host (`auditCacheKey`) |
| Persisted viewer score | DB `report.score` first | Normalized `result.score` first |

No assessment categories were removed, no scores were inflated, and no
per-domain/real-value overrides remain.
