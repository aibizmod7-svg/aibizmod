import test from "node:test";
import assert from "node:assert/strict";

import {
  auditCacheKey,
  bandFromScore,
  canonicalDomain,
  normalizeAuditResult,
  overallFromCategories,
} from "../src/lib/audit-score.ts";

const DOMAINS = ["pmspace.ai", "spacecapture.ai", "spacenexus.net"];

const baseCategories = [
  { key: "schema", label: "Structured Data", weight: 30, rawScore: 71 },
  { key: "citability", label: "AI Citability", weight: 25, rawScore: 64 },
  { key: "eeat", label: "E-E-A-T", weight: 20, rawScore: 58 },
  { key: "technical", label: "Technical SEO", weight: 10, rawScore: 83 },
  { key: "content", label: "Content Quality", weight: 10, rawScore: 67 },
  { key: "brand", label: "Brand Authority", weight: 5, rawScore: 49 },
];

function makeResult(overrides = {}) {
  return {
    auditId: "audit-abc-123",
    domain: "pmspace.ai",
    checkedAt: "2026-01-01T00:00:00.000Z",
    score: 999,
    band: "excellent",
    categoryDetails: baseCategories.map(category => ({ ...category })),
    ...overrides,
  };
}

test("Executive Summary score equals the sum of weighted category scores", () => {
  const result = normalizeAuditResult(makeResult());
  const sum = result.categoryDetails.reduce(
    (total, category) => total + category.weightedScore,
    0,
  );
  assert.equal(result.score, Math.round(sum));
  assert.equal(result.score, overallFromCategories(result.categoryDetails));
  assert.ok(Number.isInteger(result.score));
  assert.ok(result.score >= 0 && result.score <= 100);
});

test("Overall score is never inflated by the normalization step", () => {
  const raw = makeResult();
  const normalized = normalizeAuditResult(raw);
  const rawWeighted = raw.categoryDetails.reduce(
    (total, category) => total + Math.round((category.rawScore * category.weight) / 100),
    0,
  );
  assert.equal(normalized.score, rawWeighted);
});

test("Audit identity fields are preserved across normalization", () => {
  const normalized = normalizeAuditResult(makeResult());
  assert.equal(normalized.auditId, "audit-abc-123");
  assert.equal(normalized.domain, "pmspace.ai");
  assert.equal(normalized.checkedAt, "2026-01-01T00:00:00.000Z");
});

test("Missing assessments are flagged explicitly instead of silently scored as zero", () => {
  const result = normalizeAuditResult(
    makeResult({
      categoryDetails: [
        baseCategories[0],
        { key: "citability", label: "AI Citability", weight: 25 },
        ...baseCategories.slice(2),
      ],
    }),
  );
  const missing = result.categoryDetails.find(category => category.key === "citability");
  assert.equal(missing.missing, true);
  assert.equal(missing.status, "missing");
  assert.equal(missing.statusLabel, "Not assessed");
  assert.equal(missing.weightedScore, 0);
});

test("An explicitly failed assessment is not confused with an unassessed one", () => {
  const result = normalizeAuditResult(
    makeResult({
      categoryDetails: [
        { key: "brand", label: "Brand Authority", weight: 5, rawScore: 0 },
      ],
    }),
  );
  const brand = result.categoryDetails[0];
  assert.equal(brand.missing, false);
  assert.equal(brand.statusLabel, undefined);
});

test("Band is always derived from the normalized overall score", () => {
  const result = normalizeAuditResult(makeResult());
  assert.equal(result.band, bandFromScore(result.score));
});

test("Normalization is idempotent across refreshes", () => {
  const once = normalizeAuditResult(makeResult());
  const twice = normalizeAuditResult(JSON.parse(JSON.stringify(once)));
  assert.deepEqual(twice, once);
});

test("Scores are clamped to 0..100 and category weights stay integral", () => {
  const result = normalizeAuditResult(
    makeResult({
      categoryDetails: [
        { key: "schema", weight: 30, rawScore: 150 },
        { key: "citability", weight: 25, rawScore: -20 },
        { key: "eeat", weight: 20, rawScore: 100.6 },
      ],
    }),
  );
  for (const category of result.categoryDetails) {
    assert.ok(category.rawScore >= 0 && category.rawScore <= 100);
    assert.ok(category.weightedScore >= 0 && category.weightedScore <= category.weight);
  }
});

test("Canonical domain folds www, scheme, and trailing slash for the three test domains", () => {
  for (const domain of DOMAINS) {
    const canonical = canonicalDomain(domain);
    assert.equal(canonical, domain);
    assert.equal(canonicalDomain(`https://${domain}/`), canonical);
    assert.equal(canonicalDomain(`http://www.${domain}`), canonical);
    assert.equal(canonicalDomain(`https://www.${domain}/pricing?x=1`), canonical);
    assert.equal(canonicalDomain(`${domain}.`), canonical);
  }
});

test("Cache keys canonicalize so a stale www entry shares the non-www bucket", () => {
  for (const domain of DOMAINS) {
    assert.equal(
      auditCacheKey(`https://www.${domain}/`),
      auditCacheKey(domain),
    );
  }
  assert.notEqual(auditCacheKey("pmspace.ai"), auditCacheKey("spacecapture.ai"));
});

test("A completed new audit overwrites the previous cached result for the same domain", () => {
  const cache = new Map();
  cache.set(auditCacheKey("https://www.pmspace.ai/"), normalizeAuditResult(makeResult()));
  const fresh = normalizeAuditResult(
    makeResult({ auditId: "audit-new-999", categoryDetails: baseCategories.map(c => ({ ...c, rawScore: 90 })) }),
  );
  cache.set(auditCacheKey("pmspace.ai"), fresh);
  const stored = cache.get(auditCacheKey("pmspace.ai"));
  assert.equal(stored.auditId, "audit-new-999");
  assert.equal(cache.size, 1);
});
