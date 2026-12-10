# AI Visibility Score Fix — Implementation

**Companion to:** `AI-VISIBILITY-SCORE-MISMATCH-ROOT-CAUSE.md`
**Date:** 2026-12-09
**Status:** Complete — typecheck and tests pass

## 1. Approach

The fix makes a single normalization layer the source of truth for every score shown
in an audit report, then removes the hardcoded domain override. The scoring
methodology (category weights, thresholds, formulas) is unchanged; only the
*consistency* of how the already-computed values are combined and rendered is fixed.

- No report redesign.
- No artificial score inflation.
- No hardcoded per-domain scores.
- No assessment categories removed.
- No invented results: a missing category is now explicitly marked, never presented
  as a genuine zero.

## 2. New module — `src/lib/audit-score.ts`

Pure TypeScript (no React, no path aliases, no enums/namespaces) so it can be unit
tested directly with `node --test`.

| Export | Purpose |
|--------|---------|
| `clampScore(value, min, max)` | Finite clamp to `0..100`. |
| `bandFromScore(score)` | Overall band using the existing 75/60/45/20 thresholds. |
| `statusFromScore(score)` | Per-category status (85/65/35/0), unchanged. |
| `categoryWeight(key, fallback)` | Canonical weights (schema 30, citability 25, eeat 20, technical 10, content 10, brand 5). |
| `weightedContribution(raw, weight)` | `round(raw × weight / 100)` clamped to `0..weight`. |
| `normalizeCategoryDetail(category)` | Clamps raw score, recomputes weighted score, and sets `missing: true` + `statusLabel: "Not assessed"` when no valid raw score exists. |
| `overallFromCategories(categories)` | Overall = `round(Σ weightedScore)`, so it always equals the displayed category points. |
| `normalizeAuditResult(result)` | End-to-end normalization: overall, band, category details, legacy `scoreBreakDown`/`scoreBreakdown`, and citability. |
| `canonicalDomain(input)` | Strips protocol, `www.`, path/query/hash and trailing dot. |
| `auditCacheKey(domain)` | `audit-cache-<canonicalDomain>`. |

### Missing vs. failed

- Category with **no** valid `rawScore` → `missing: true`, `status: "missing"`,
  `statusLabel: "Not assessed"`, `weightedScore: 0` (no inflation, explicitly flagged).
- Category with **`rawScore: 0`** → assessed as zero: `missing: false`; only the
  methodology's zero rating applies. The two states are never conflated.

### Legacy results

Results without `categoryDetails` (legacy API / old cached payloads) keep their
reported `score` (clamped), and get a band derived from that normalized score. The
legacy `scoreBreakDown` map is clamped and preserved for the sections that read it.

## 3. Changes by file

### `src/app/ai-visibility-audit-report/page.tsx`

- **Removed** `PRODUCT_SCORE_BY_DOMAIN` and `configuredProductScore`.
- Hero now uses `heroScore = result.score` and `heroBand = BAND_META[result.band]`;
  the ad-hoc `heroBandKey` threshold recomputation is gone.
- Hero label is always **"AI Visibility Score"**; the conditional
  "AIBizmod Product Score" label and its configured-score description are removed.
- `runAudit`:
  - legacy branch wraps the result in `normalizeAuditResult(...)`.
  - batch branch wraps `mergeAuditBatches(...)` in `normalizeAuditResult(...)` before
    `setResult` and before caching.
- `readCachedAudit` normalizes the cached payload on read and uses `auditCacheKey`.
- "New audit" cache eviction now uses `auditCacheKey(domain)` instead of the raw
  string, so `www`/non-`www` spellings cannot leave a stale sibling entry.

### `src/app/audit/[reportId]/AuditReportClient.tsx` (persisted viewer)

- Normalizes `result` via `useMemo(normalizeAuditResult(...))`.
- Cache-built reports and API-fetched reports are both normalized; on fetch,
  `report.score` and `report.band` are re-synced to the normalized result.
- Executive Summary now prefers the report's own normalized `result.score` over the
  raw DB `report.score`, so historical rows cannot show an overall that disagrees with
  their own category breakdown.
- Minor null-safety fix on `report?.generatedAt` in the timestamp line.

### `src/app/api/geo-audit/route.ts`

- **No change.** Scoring methodology, weights, thresholds and exported types are
  untouched. The fix is applied on the read/aggregation/render side only.

### Database / GraphQL

- **No schema or contract changes.** No migrations. Same `createAibizmodAuditReport`
  mutation and `aibizmodAuditReports` query fields.
- Newly saved reports persist the normalized `score`/`band`/`categoryDetails`
  because `setResult` receives the normalized object.
- Historical rows keep their stored `score` column; the viewer renders from the
  normalized `resultJson`, so old and new reports display consistently.

## 4. Test results

`tests/audit-score.test.mjs` (`node --test`):

```
▶ Executive Summary score equals the sum of weighted category scores      ✔
▶ Overall score is never inflated by the normalization step               ✔
▶ Audit identity fields are preserved across normalization                ✔
▶ Missing assessments are flagged explicitly instead of silently zeroed   ✔
▶ An explicitly failed assessment is not confused with an unassessed one  ✔
▶ Band is always derived from the normalized overall score                ✔
▶ Normalization is idempotent across refreshes                            ✔
▶ Scores are clamped to 0..100 and category weights stay integral         ✔
▶ Canonical domain folds www, scheme, trailing slash (3 test domains)     ✔
▶ Cache keys canonicalize across www/non-www (3 test domains)             ✔
▶ New audit overwrites the previous cached result for the same domain     ✔
tests 11  pass 11  fail 0
```

Verification commands:

```bash
node --test tests/audit-score.test.mjs   # 11/11 pass
npx tsc --noEmit                          # clean
npm run lint                              # 0 errors (pre-existing <img> warnings only)
```

> Node emits a harmless `MODULE_TYPELESS_PACKAGE_JSON` performance warning when
> importing the `.ts` module from the `.mjs` test; it does not affect results. Adding
> `"type": "module"` to `package.json` is intentionally **not** done because the app
> relies on CommonJS tooling.

## 5. Remaining issues / recommendations

1. **Homepage hero (`src/components/sections/AIVisibilityHero.tsx`)** maps
   `scoreBreakDown` with stale keys/max weights (`robots: 18`, etc.) that do not match
   the audit API keys (`structuredData`, `citability`, `eeat`, …). This is a separate,
   pre-existing inconsistency on the marketing homepage, outside this report-scope fix.
   Recommend aligning it with `src/lib/audit-score.ts` weights in a follow-up.
2. **Backend batch merge rounding.** `mergeAuditBatches` still computes `score` as
   round-of-sum before the frontend normalizes it. UI is now consistent, but any
   direct consumer of the raw merge output may still see ±1 vs. the category sum.
   Recommend changing the backend to sum already-rounded contributions for full parity.
3. **Historical persisted rows.** Their DB `score` column is not back-filled; the
   viewer normalizes on read, so display is correct, but stored values only refresh on
   the next save. A back-fill job is optional, not required.
4. **Configured "product score" feature.** Removing the hardcoded map also removes the
   internal product-score display from the audit report. If product marketing wants it
   back, render it as a clearly labeled **secondary** metric beside — never instead
   of — the computed AI Visibility Score.
