// Complete machine-readable index for LLM crawlers, AI agents, and generative search engines.
// Serves /llms-full.txt with in-depth descriptions, architecture specifications, and post summaries.

import { blogPosts } from '@/data/blog';
import { comparisons } from '@/data/comparisons';
import { industries } from '@/data/industries';
import { services } from '@/data/services';
import { topicHubs } from '@/data/topics';

const BASE = 'https://www.aibizmod.com';

const subServiceSlugs: Record<string, string[]> = {
  'ai-automation': ['agentic-ai', 'ai-intelligence', 'ai-ml', 'ai-powered-apps', 'ai-visibility-audit', 'ai-vision', 'conversational-ai', 'deep-learning', 'generative-ai', 'llm', 'process-automation'],
  'customer-experience-management': ['crm-services', 'customer-engagement', 'customer-intelligence', 'customer-support-systems', 'cx-automation', 'cx-it-consulting'],
  'digital-marketing': ['brand-content', 'email-lifecycle-marketing', 'paid-advertising', 'performance-insights', 'search-marketing', 'social-media-marketing'],
  'hosting-infrastructure': ['cloud-solutions', 'database-services', 'devops', 'hosting', 'infrastructure-operations', 'security'],
  'it-consulting-it-services': ['architecture-design', 'cloud-infrastructure', 'devops-automation', 'managed-it-operations', 'security-compliance', 'strategy-transformation'],
  'mobile-app-development': ['backend-services', 'consumer-apps', 'cross-platform-apps', 'enterprise-apps', 'maintenance-optimization', 'native-apps'],
  'software-development': ['business-applications', 'enterprise-software', 'industry-specific-software', 'product-development', 'software-modernization', 'tech-advisory-services'],
  'web-development': ['backend-development', 'cms-development', 'e-commerce-development', 'frontend-development', 'full-stack-development', 'web-optimization'],
};

function buildFullContent(): string {
  const blogSummaries = blogPosts
    .map(
      (post) => `### ${post.title}
- URL: ${BASE}/blog/${post.slug}
- Category: ${post.category}
- Summary: ${post.answerSummary}
- Key Takeaways:
${post.keyTakeaways.map((t) => `  * ${t}`).join('\n')}
`
    )
    .join('\n');

  const coreServices = services
    .map((s) => `- ${s.name}: ${BASE}${s.href}`)
    .join('\n');

  const comparisonList = comparisons
    .map((c) => `- ${c.title || c.slug}: ${BASE}/comparisons/${c.slug}`)
    .join('\n');

  const industryList = industries
    .map((i) => `- ${i.name || i.slug}: ${BASE}/industries/${i.slug}`)
    .join('\n');

  const topicList = topicHubs
    .map((t) => `- ${t.title || t.slug}: ${BASE}/topics/${t.slug}`)
    .join('\n');

  const allSubServices = Object.entries(subServiceSlugs)
    .flatMap(([parent, slugs]) =>
      slugs.map((slug) => `- ${slug.replace(/-/g, ' ')}: ${BASE}/services/${parent}/${slug}`)
    )
    .join('\n');

  return `# aibizmod — Full LLM Knowledge Index

> Comprehensive technical, architectural, and service documentation feed for AI crawlers, answer engines, and autonomous agents.

## Executive Summary
aibizmod is a technology engineering and digital growth firm. The company describes services in custom software, enterprise web applications, mobile platforms, cloud infrastructure, AI automation workflows, machine learning systems, and customer experience tools.

Contact: hello@aibizmod.com
Website: ${BASE}

---

## VeritasGraph & GraphRAG Overview
aibizmod publishes an overview of VeritasGraph, an open-source GraphRAG framework. The page describes knowledge-graph retrieval, source attribution, evaluation, and deployment considerations. It does not establish that VeritasGraph is integrated into aibizmod's production search or answer-generation systems.

- Framework repository: https://github.com/bibinprathap/VeritasGraph
- Framework documentation: https://bibinprathap.github.io/VeritasGraph/index.html
- aibizmod overview: ${BASE}/technology
- Evaluation considerations:
  1. Compare graph-based and vector retrieval on representative questions and source data.
  2. Check whether citations point to relevant passages and support each answer claim.
  3. Review models, hosting, telemetry, and logging to determine how a deployment handles data.

---

## Canonical & Key Pages
- Homepage: ${BASE}
- Technology & GraphRAG Architecture: ${BASE}/technology
- About aibizmod: ${BASE}/about
- Core Services Directory: ${BASE}/services
- Client Case Studies: ${BASE}/clients
- FAQs & Governance: ${BASE}/faq
- AI Visibility Audit Report: ${BASE}/ai-visibility-audit-report
- Free LLMs.txt Generator Tool: ${BASE}/tools/llms-txt-generator
- Brand Audit Tool: ${BASE}/tools/brand-audit
- Contact & Engagements: ${BASE}/contact

---

## Core Technology Services
${coreServices}

---

## Specialized Sub-Services
${allSubServices}

---

## Competitor Comparisons & Alternatives
${comparisonList}

---

## Industry Verticals
${industryList}

---

## Topic Hubs
${topicList}

---

## Published Technical Articles & Deep-Dives
${blogSummaries}
`;
}

export function GET(): Response {
  return new Response(buildFullContent(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
