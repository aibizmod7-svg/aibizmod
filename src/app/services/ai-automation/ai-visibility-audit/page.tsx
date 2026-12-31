import type { Metadata } from "next";
import SubservicePageLayout, {
  type SubservicePageData,
} from "@/components/SubservicePageLayout";

export const metadata: Metadata = {
  title: "AI SEO & AI Visibility Audit | aibizmod",
  description:
    "AI search optimization services to benchmark selected prompts, review citations and website readiness, and plan next steps across ChatGPT, Gemini, Perplexity, and Google AI experiences. Results vary; no ranking or citation is guaranteed.",
  keywords: [
    "AI visibility audit",
    "AI ranking",
    "AI optimization",
    "AI optimisation",
    "AI monitoring tools",
    "AI search visibility",
    "generative engine optimization",
    "GEO services",
    "ChatGPT optimization",
    "Perplexity visibility",
    "Google AI search optimization",
    "Gemini search visibility",
    "AI search strategy",
    "citation gap analysis",
    "entity recognition audit",
    "LLM search optimization",
  ],
  alternates: {
    canonical: "https://www.aibizmod.com/services/ai-automation/ai-visibility-audit",
  },
  openGraph: {
    title: "AI SEO & AI Visibility Audit | aibizmod",
    description:
      "Benchmark selected prompts, review citations and website readiness, and plan AI search visibility improvements. Results vary by platform, prompt, and time.",
    url: "/services/ai-automation/ai-visibility-audit",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI SEO & AI Visibility Audit | aibizmod",
    description:
      "Benchmark selected prompts, review citations and website readiness, and plan AI search visibility improvements. Results vary by platform, prompt, and time.",
  },
};

const data: SubservicePageData = {
  name: "AI Visibility Audit",
  parentName: "AI & Automation",
  parentSlug: "ai-automation",
  slug: "ai-visibility-audit",
  directAnswer: {
    question: "What does an AI visibility audit measure?",
    text: "An AI visibility audit checks how a business appears in selected AI search and answer experiences for a defined set of prompts. It records whether the business is retrieved, cited, mentioned, or recommended, then reviews relevant website and source signals to explain the results. Findings are a snapshot: responses can vary by platform, prompt, and time, and the audit does not guarantee rankings or recommendations.",
  },
  solvesHeading: "What problems does an AI visibility audit address?",
  faqHeading: "What do businesses ask about an AI visibility audit?",
  tagline:
    "• Buyers now ask ChatGPT, Gemini, Claude, Perplexity, and Google AI Search for recommendations before they visit supplier websites.\n• AI ranking means more than one position. It covers whether your brand is retrieved, cited, mentioned, recommended, or ignored.\n• Our AI Visibility Audit benchmarks your current AI search visibility, identifies citation gaps, compares competitor presence, and turns the findings into a practical GEO roadmap.",
  heroImage:
    "/services/automation/ai-visibility-audit-hero.webp",

  solves: {
    challenge:
      "A business may be absent from selected AI-generated answers even when it has a relevant website. The reason is not always visible from a result alone: page accessibility, content clarity, available sources, prompt wording, and platform behavior can all affect what appears. Traditional rank reports do not show whether a business was mentioned or cited in a chosen set of AI answers.",
    challengePoints: [
      "Unclear AI search presence - A website can be relevant yet absent from a particular answer; the reasons require investigation and are not always observable.",
      "Limited comparison data - Without a consistent prompt set, it is difficult to compare observed brand mentions and citations with competitors over time.",
      "No AI search baseline - Standard rank tracking does not record presence in a selected set of AI-generated answers.",
      "No monitoring process - Teams may lack a repeatable way to review the same prompts, platforms, cited sources, and competitor mentions.",
    ],
    solution:
      "We check a defined set of prompts across selected AI answer experiences, record observed retrieval, citations, mentions, or recommendations, and compare results with selected competitors. We review relevant website pages, content structure, structured data, internal links, and external references, then prioritize practical actions. The audit describes observed results and potential improvements; it cannot determine every platform decision or guarantee future visibility.",
    solutionPoints: [
      "Benchmark selected prompts - Record whether the business appears, is cited, or is mentioned in the selected platform responses, with the prompt and date noted.",
      "Review source and content gaps - Compare observed citations and answers with relevant website pages and available external references.",
      "Assess website readiness - Review crawl access, page structure, direct answers, service information, structured data, and internal links.",
      "Prioritise next steps - Provide a scoped action plan and a repeatable measurement approach; changes do not guarantee a particular answer or citation.",
    ],
  },

  capabilities: [
		{
			icon: 'eye',
			title: 'AI Visibility Benchmark',
			description:
				'Measure your visibility across AI search platforms and understand where your brand stands today.',
			image: '/services/ai-automation/ai-visibility-audit-ai-visibility-benchmark.webp',
			imageAlt: 'AI & Automation AI Visibility Benchmark capability illustration.',
		},
		{
			icon: 'users',
			title: 'Competitor Analysis',
			description:
					'Compare recorded responses, mentions, and citations for selected prompts with those of chosen competitors.',
			image: '/services/ai-automation/ai-visibility-audit-competitor-analysis.webp',
			imageAlt: 'AI & Automation Competitor Analysis capability illustration.',
		},
		{
			icon: 'search',
			title: 'Citation Gap Analysis',
			description:
					'Review sources cited in available responses and identify relevant information or citation gaps for follow-up.',
			image: '/services/ai-automation/ai-visibility-audit-citation-gap-analysis.webp',
			imageAlt: 'AI & Automation Citation Gap Analysis capability illustration.',
		},
		{
			icon: 'target',
			title: 'Prompt Mapping',
			description:
					'Define representative prompts and search intents for repeatable checks, then record where the business and selected competitors appear.',
			image: '/services/ai-automation/ai-visibility-audit-prompt-mapping.webp',
			imageAlt: 'AI & Automation Prompt Mapping capability illustration.',
		},
		{
			icon: 'lineChart',
			title: 'AI Ranking and Monitoring',
			description:
				'Track retrieval, citation, mention, recommendation share, platform coverage, and competitor visibility across a monthly AI search scorecard.',
			image: '/services/ai-automation/ai-visibility-audit-opportunity-identification.webp',
			imageAlt: 'AI ranking and monitoring dashboard for AI search visibility.',
		},
		{
			icon: 'fileText',
			title: 'Site Readiness Review',
			description:
				'Evaluate whether your website is crawlable, readable, semantically structured, and clear enough for search engines, AI answer systems, and browser agents.',
			image: '/services/ai-automation/ai-visibility-audit-site-readiness-review.webp',
			imageAlt: 'AI & Automation Site Readiness Review capability illustration.',
		},
		{
			icon: 'database',
			title: 'Structured Data Assessment',
			description:
					'Review whether Schema.org markup is accurate, valid, and consistent with the visible business and service information.',
			image: '/services/ai-automation/ai-visibility-audit-structured-data-assessment.webp',
			imageAlt: 'AI & Automation Structured Data Assessment capability illustration.',
		},
		{
			icon: 'cpu',
			title: 'Content Intelligence Review',
			description:
					'Review whether pages provide clear, useful answers to relevant customer questions and describe services consistently.',
			image: '/services/ai-automation/ai-visibility-audit-content-intelligence-review.webp',
			imageAlt: 'AI & Automation Content Intelligence Review capability illustration.',
		},
		{
			icon: 'shield',
			title: 'Authority Signal Analysis',
			description:
					'Review relevant backlinks, brand mentions, and other external references as context for the audit; their effect on individual answers is not directly controllable.',
			image: '/services/ai-automation/ai-visibility-audit-authority-signal-analysis.webp',
			imageAlt: 'AI & Automation Authority Signal Analysis capability illustration.',
		},
		{
			icon: 'compass',
			title: 'Opportunity Identification',
			description:
				'Prioritise high-impact improvements that can increase AI search visibility without creating thin AI-only content or chasing unverified ranking tricks.',
			image: '/services/ai-automation/ai-visibility-audit-opportunity-identification.webp',
			imageAlt: 'AI & Automation Opportunity Identification capability illustration.',
		},
		{
			icon: 'rocket',
			title: '90-Day Implementation Roadmap',
			description:
					'Receive a prioritized action plan with suggested timing and checkpoints for reviewing progress.',
			image: '/services/ai-automation/ai-visibility-audit-90day-implementation-roadmap.webp',
			imageAlt: 'AI & Automation 90-Day Implementation Roadmap capability illustration.',
		}
	],

  whatsIncluded: [
    {
      title: "Prompt Map",
      description:
        "A documented set of representative search queries and conversational prompts for repeatable checks of relevant services.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80&fit=crop",
      imageAlt:
        "A business analyst viewing digital marketing and data visualization graphs on a screen representing conversational prompt maps.",
    },
    {
      title: "Visibility Benchmark",
      description:
        "A dated snapshot of observed brand presence, citations, mentions, and selected competitor responses across the platforms included in the audit.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80&fit=crop",
      imageAlt:
        "Dashboard with web analytics, keyword indexing statistics, and traffic growth charts representing AI visibility benchmarking.",
    },
    {
      title: "Citation Gap Analysis",
      description:
        "A review of sources cited in available responses and how those sources relate to the information on your website.",
      image:
        "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&q=80&fit=crop",
      imageAlt:
        "Consultant pointing to data points on a technical citation index and reference checklist.",
    },
    {
      title: "Site Readiness Review",
      description:
        "A review of website crawlability, page structure, and structured data for accuracy and accessibility.",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80&fit=crop",
      imageAlt:
        "Developer team collaborating in front of desktop screen optimizing site readiness schema.",
    },
    {
      title: "Competitor Comparison",
      description:
        "A side-by-side record of how selected platforms mention or cite your business and chosen competitors for the same prompts.",
      image:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&q=80&fit=crop",
      imageAlt:
        "Analytical dashboards representing competitor intelligence matrices and keyword overlap diagrams.",
    },
    {
      title: "Entity Recognition Audit",
      description:
        "A review of whether your business, services, products, and people are described consistently across your website and selected sources.",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80&fit=crop",
      imageAlt:
        "Printed circuit boards and neural networking structures symbolizing search entity graphs and knowledge bases.",
    },
    {
      title: "Content Quality Review",
      description:
        "A review of how clearly and directly your content answers relevant customer questions and supports its factual claims.",
      image:
        "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&q=80&fit=crop",
      imageAlt:
        "Notebook open next to a laptop displaying content guidelines and copy editing spreadsheets.",
    },
    {
      title: "Authority Assessment",
      description:
        "A review of relevant external references, reviews, mentions, and links that provide context about your business.",
      image:
        "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&q=80&fit=crop",
      imageAlt:
        "Business strategist reviewing brand trust indexes, reviews, and domain authority indicators.",
    },
    {
      title: "Opportunity Report",
      description:
        "A prioritized list of practical website and content actions based on the audit findings, without promising a specific visibility outcome.",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&q=80&fit=crop",
      imageAlt:
        "Workspace displaying optimization tasks, timelines, and impact metrics.",
    },
    {
      title: "90-Day Roadmap",
      description:
        "An action plan with suggested fixes, content work, and checkpoints for your team to review over time.",
      image:
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=400&q=80&fit=crop",
      imageAlt:
        "A developer desk layout showing a detailed calendar, project roadmap, and structured plan docs.",
    },
  ],

  useCases: [
    {
      industry: "Local Businesses",
      title: "Appearing in Nearby Search",
      description:
        "Review whether location details and structured data are consistent, and record how selected local-service prompts and responses describe the business.",
    },
    {
      industry: "SaaS",
      title: "Software Product Comparisons",
      description:
        "Review product and service descriptions alongside available third-party sources for selected software comparison prompts, then note observed mentions and citations.",
    },
    {
      industry: "E commerce",
      title: "Conversational Shopping Discovery",
      description:
        "Review visible product information and relevant structured data for consistency, then record available citations or mentions for selected shopping prompts.",
    },
    {
      industry: "Professional Services",
      title: "Client Recommendation Authority",
      description:
        "Review service descriptions and available external references, then record whether selected advisory-service prompts mention or cite the business.",
    },
  ],

  technologies: [
    "ChatGPT",
    "Google Gemini",
    "Anthropic Claude",
    "Perplexity AI",
    "Schema.org Markup",
    "Google Search Console",
    "Google Analytics (GA4)",
    "SEO Crawlers (Screaming Frog)",
    "Ahrefs",
    "SEMrush",
    "Knowledge Graphs",
    "Entity APIs",
  ],

  benefits: [
    {
      title: "Increase AI Search Visibility",
      description:
        "Establish a dated baseline of observed mentions and citations across selected prompts and available AI answer experiences.",
    },
    {
      title: "Identify Content and Source Gaps",
      description:
        "Use prompt and citation observations to identify website information or external references that may need review.",
    },
    {
      title: "Plan Practical Improvements",
      description:
        "Prioritize crawlability, content clarity, service consistency, structured data, and relevant internal links based on the audit findings.",
    },
  ],

  pricing: {
    intro:
      "Fixed-scope engagements with transparent pricing. Every engagement includes the benchmark, the gap analysis, and the implementation roadmap — the difference is how much of the roadmap we execute for you.",
    tiers: [
      {
        name: "AI Visibility Audit",
        price: "£1,450",
        period: "one-off",
        description:
          "A diagnostic engagement: benchmark your brand across ChatGPT, Gemini, Claude, and Perplexity, map citation gaps against competitors, and receive a 90-day roadmap your team can execute.",
        features: [
          "20–30 prompts across category, comparison, and problem queries",
          "Visibility benchmark vs 3 competitors across 4 engines",
          "Citation gap and site readiness review",
          "Structured data and entity recognition assessment",
          "Prioritised 90-day roadmap with quick wins",
          "One executive review session",
        ],
      },
      {
        name: "Audit + Implementation",
        price: "£3,900",
        period: "typical retainer",
        description:
          "The audit plus execution: our team implements the highest-impact fixes — page structure, schema, content, and internal linking — and re-measures the benchmark at the end.",
        features: [
          "Everything in AI Visibility Audit",
          "Implementation of P0 and P1 roadmap fixes",
          "Page-level GEO rewrites and schema markup",
          "Internal linking and authority signal plan",
          "Re-measurement scorecard after 90 days",
          "Monthly status calls and Slack access",
        ],
        featured: true,
      },
      {
        name: "Continuous Programme",
        price: "£950",
        period: "per month",
        description:
          "Ongoing monitoring and optimisation: a monthly AI search scorecard, prompt-set updates, content and citation work each sprint, and quarterly re-benchmarking.",
        features: [
          "Monthly AI visibility scorecard",
          "Monthly prompt set refresh and monitoring",
          "Continuous content, schema, and citation work",
          "Quarterly competitor re-benchmark",
          "Drop alerts on key prompts",
          "Dedicated delivery team",
        ],
      },
    ],
    note:
      "Prices are indicative starting points for UK small and medium businesses. Final scopes and pricing are confirmed after a free consultation call — larger or multi-brand programmes are scoped individually.",
  },

  faqs: [
    {
      q: "What is an AI Visibility Audit?",
      a: "An AI Visibility Audit records whether your business appears, is cited, or is mentioned in responses to a defined set of prompts on selected platforms. It reviews relevant website pages and available sources, then provides prioritized actions. Results vary by platform, prompt, and time; the audit cannot determine every platform decision or guarantee inclusion.",
    },
    {
      q: "How is this different from SEO?",
      a: "Traditional SEO helps search engines discover, understand, and rank relevant pages. AI search optimization and GEO also consider how a business's information appears in generated answers, including mentions and citations where available. The work can include technical accessibility, clear and useful content, consistent service information, accurate structured data, and relevant external references. These practices do not guarantee a mention or citation.",
    },
    {
      q: "How do you measure AI visibility?",
      a: "We record observable outcomes for a defined prompt set, such as whether the business appears, whether a page is cited, and which competitors or sources are mentioned. We note the platform and date so later checks can use the same prompts. This is a measurement framework for the audit, not a universal ranking system; responses can change and some platforms expose limited source information.",
    },
    {
      q: "Which AI platforms are included?",
      a: "The audit can include selected experiences such as ChatGPT, Gemini, Claude, Perplexity, and Google AI Overviews where available and within the agreed scope. The report identifies the platforms and prompts checked. Results are a snapshot and should not be treated as a comprehensive or universal view of every user's answers.",
    },
    {
      q: "What are AI monitoring tools used for?",
      a: "AI monitoring tools track how often a brand appears in AI-generated answers, which competitors are cited, which source pages are used, and how answer sentiment changes over time. We can use dedicated tools or a manual prompt scorecard depending on budget and the number of prompts that need tracking.",
    },
    {
      q: "What is the difference between AI optimization and GEO?",
      a: "AI optimization can refer broadly to making information usable by AI systems. GEO, or Generative Engine Optimization, refers to work intended to improve how website information can be discovered and used in generated search answers. It can overlap with SEO, and no checklist or markup guarantees that a platform will cite or recommend a business.",
    },
    {
      q: "Why is my business not showing up in ChatGPT answers?",
      a: "There can be several reasons: the relevant pages may be difficult to find or interpret, the business may have limited supporting sources or citations, or the prompts and context may not match its offering. An AI visibility audit checks selected prompts and sources to identify possible gaps; results vary, and no single factor guarantees inclusion.",
    },
    {
      q: "How often should I repeat an AI visibility audit?",
      a: "There is no universal interval. AI answers can vary by platform and prompt, so ongoing tracking is most useful when you compare the same priority prompts on a consistent schedule. Review citations and competitor mentions, and rerun a full audit after substantial changes to your site or content.",
    },
  ],

  relatedResources: [
    {
      title: "How To Improve AI Ranking Across ChatGPT, Perplexity, Gemini, and Google AI Search",
      description:
        "The AI visibility ladder — retrieved, cited, mentioned, recommended — and what improves each rung across answer engines.",
      href: "/blog/how-to-improve-ai-ranking",
    },
    {
      title: "AI Monitoring Tools for Brand Visibility: What To Track Before Buying Software",
      description:
        "What to track before buying AI visibility software: prompt sets, baselines, citation sources, and monthly cadence.",
      href: "/blog/ai-monitoring-tools",
    },
    {
      title: "AI SEO Services: What Businesses Need Before AI Search Takes More Clicks",
      description:
        "What AI SEO services include, how they differ from traditional SEO, and how to improve visibility across answer engines.",
      href: "/blog/ai-seo-services",
    },
    {
      title: "Google AI Search Optimization: What Helps, What Does Not",
      description:
        "What Google actually says about AI Overviews and AI Mode, what does not help, and what to measure.",
      href: "/blog/google-ai-search-optimization",
    },
    {
      title: "Digital Marketing Services",
      description:
        "Explore AIBizmod's wider digital marketing services and how AI search visibility fits alongside SEO, paid campaigns, and measurement.",
      href: "/services/digital-marketing",
    },
    {
      title: "SEO Services & AI Search Optimization",
      description:
        "Review the SEO, GEO, and AI search optimization services that can address website and content findings from an AI visibility audit.",
      href: "/services/digital-marketing/search-marketing",
    },
  ],
};

export default function AIVisibilityAuditPage() {
  return <SubservicePageLayout data={data} />;
}
