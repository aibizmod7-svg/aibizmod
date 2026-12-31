import type { Metadata } from "next";
import SubservicePageLayout, {
  type SubservicePageData,
} from "@/components/SubservicePageLayout";

export const metadata: Metadata = {
  title: "AI Agent Development & Agentic AI Solutions | aibizmod",
  description:
    "Explore AI agents for business: scoped systems that interpret tasks, use approved tools and APIs, and route uncertain or high-impact actions for human review.",
  keywords: [
    "AI agent",
    "Agentic AI",
    "AI agents for business",
    "AI agent development",
    "Agentic AI solutions",
    "AI workflow automation",
    "AI agent integration",
  ],
  alternates: {
    canonical: "https://www.aibizmod.com/services/ai-automation/agentic-ai",
  },
  openGraph: {
    title: "AI Agent Development & Agentic AI Solutions | aibizmod",
    description:
      "AI agents for business, designed around defined workflows, approved tools, access boundaries, and human review.",
    url: "/services/ai-automation/agentic-ai",
  },
};

const data: SubservicePageData = {
  name: "Agentic AI Solutions & AI Agent Development",
  parentName: "AI & Automation",
  parentSlug: "ai-automation",
  slug: "agentic-ai",
  tagline:
    "AI agents for business can interpret a defined task, choose among approved steps and tools, and request human review when needed. AIBizmod scopes agentic AI solutions around a real workflow, available data, integrations, and permission boundaries. For predictable processes, traditional automation or an AI-powered workflow may be the simpler fit.",
  directAnswer: {
    question: "How can a business scope an agentic workflow project and estimate the effort?",
    text: "Scope it by setting a business outcome, mapping the current process and connected systems, and agreeing the agent's responsibilities and human review points. Discovery then informs a pilot, exception tests, rollout plan, and effort estimate based on complexity, integrations, data readiness, security, and oversight.",
  },
  heroImage:
    "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1000&q=80&auto=format&fit=crop",

  solves: {
    challenge:
      "Teams may need to interpret emails, documents, or changing operational information before choosing the next step. Rule-based automation handles repeatable steps well, but a fixed workflow may not interpret variable language or incomplete inputs. Giving an AI system broad access without clear limits can also create avoidable risk.",
    challengePoints: [
      "Unstructured requests or documents need interpretation before they can be routed",
      "Several business tools may need to be checked or updated during one workflow",
      "Teams need clear permissions, review points, and exception handling before an agent can act",
    ],
    solution:
      "AIBizmod offers agentic AI design and implementation for workflows where an AI model may need to interpret context and select among approved actions. The agent can use configured tools, APIs, or business data only within the access granted to it. Human approval can be required for sensitive, financial, external, or otherwise high-impact actions. Discovery should first determine whether an agent is appropriate or whether a chatbot, AI-assisted workflow, or conventional automation is a better fit.",
    solutionPoints: [
      "Define the task, expected outcome, data sources, and limits on what the system may do",
      "Design integrations, permissions, human approval, escalation, and exception handling",
      "Test normal paths and failure cases before a bounded deployment, then monitor and review",
    ],
  },

  capabilities: [
		{
			icon: 'cpu',
			title: 'Goal-Directed AI Agents',
			description:
				'Configure an agent to interpret a defined goal and carry out approved steps, with human review where the workflow requires it.',
			image: '/services/ai-automation/agentic-ai-autonomous-digital-agents.webp',
			imageAlt: 'AI & Automation Autonomous Digital Agents capability illustration.',
		},
		{
			icon: 'network',
			title: 'Cross-Platform Tool Integration',
			description:
				'Connect an agent to selected systems, data, and third-party APIs where access and integration support the required workflow.',
			image: '/services/ai-automation/agentic-ai-crossplatform-tool-integration.webp',
			imageAlt: 'AI & Automation Cross-Platform Tool Integration capability illustration.',
		},
		{
			icon: 'refreshCw',
			title: 'Monitoring and Feedback',
			description:
				'Record outcomes and exceptions so people can review performance and make controlled changes to prompts, rules, or workflow design.',
			image: '/services/ai-automation/agentic-ai-continuous-learning-loops-the-feedback-flow.webp',
			imageAlt: 'Monitoring and feedback for AI agent workflows capability illustration.',
		},
		{
			icon: 'shield',
			title: 'Human-in-the-Loop Oversight',
			description:
				'Set permission boundaries and human approval points for sensitive or high-impact actions; controls reduce risk but do not make a system error-proof.',
			image: '/services/ai-automation/agentic-ai-humanintheloop-oversight.webp',
			imageAlt: 'AI & Automation Human-in-the-Loop Oversight capability illustration.',
		},
		{
			icon: 'workflow',
			title: 'Multi-Agent Orchestration',
			description:
				'Where the task justifies the added complexity, separate agents can be designed to handle bounded subtasks under a coordinating workflow.',
			image: '/services/ai-automation/agentic-ai-multiagent-orchestration.webp',
			imageAlt: 'AI & Automation Multi-Agent Orchestration capability illustration.',
		},
		{
			icon: 'bell',
			title: 'Intelligent Exception Handling',
			description:
				'Log integration errors, apply configured retry rules, and pause or escalate when the workflow cannot proceed safely.',
			image: '/services/ai-automation/agentic-ai-intelligent-exception-handling.webp',
			imageAlt: 'AI & Automation Intelligent Exception Handling capability illustration.',
		}
	],

  useCases: [
    {
      industry: "Customer Operations",
      title: "Enquiry Triage and Routing",
      description:
        "A possible workflow can classify an incoming enquiry, gather relevant information from approved sources, and route it to the right queue through a supported CRM or ticketing integration. A person reviews unclear, sensitive, or customer-impacting cases before a response or account action is made.",
    },
    {
      industry: "Document Operations",
      title: "Document Review and Exception Routing",
      description:
        "An agent can help extract information from incoming business documents and compare it with configured requirements. Missing, conflicting, or low-confidence information is sent to a reviewer; the agent should not approve a consequential transaction on its own.",
    },
    {
      industry: "Internal Operations",
      title: "Approval Preparation",
      description:
        "A workflow can gather the records required for an internal request, check that required fields are present, and prepare a summary for an authorized approver. Approval and final execution remain with the designated person for sensitive or high-impact actions.",
    },
    {
      industry: "Business Reporting",
      title: "Information Gathering and Draft Reporting",
      description:
        "With permitted access to selected data sources, an agent can gather records and prepare a draft summary for a team member to verify. Data gaps, unusual values, and failed connections should be flagged instead of silently treated as correct.",
    },
  ],

  technologies: [
    "LangGraph",
    "AutoGen",
    "CrewAI",
    "OpenAI API",
    "Anthropic Claude API",
    "LangChain",
    "n8n",
    "Python",
    "FastAPI",
    "REST APIs",
    "Docker",
    "PostgreSQL",
  ],

  benefits: [
    {
      title: "Fewer Manual Handoffs",
      description:
        "A suitable agent workflow may reduce repeated copying, searching, and routing between approved business systems.",
    },
    {
      title: "Support for Variable Inputs",
      description:
        "AI can help interpret requests or documents that do not arrive in one fixed format, with uncertain cases routed for review.",
    },
    {
      title: "Controlled Tool Access",
      description:
        "Limit the systems and actions available to an agent, and require approval for steps that carry greater risk.",
    },
    {
      title: "Visible Exceptions",
      description:
        "Logging and escalation can help teams identify failed integrations, incomplete information, and tasks that need a person.",
    },
    {
      title: "Measured Improvement",
      description:
        "Review task outcomes and exceptions after deployment to decide whether the workflow should be adjusted, constrained, or stopped.",
    },
  ],

  faqs: [
    {
      q: "What prevents an autonomous AI agent from making a costly mistake, like sending an incorrect purchase order to a vendor?",
      a: "Human review points can be configured for sensitive or high-impact actions, and an agent can be limited to preparing a draft until an authorized person approves it. Lower-risk steps may be allowed to run within defined permissions after testing. Guardrails reduce risk but do not provide absolute control, so monitoring and exception handling are still needed.",
    },
    {
      q: "What happens if an agent encounters an unexpected error or a software API breaks mid-task?",
      a: "A workflow can log failures, apply configured retries or alternate routes, and stop or escalate when it cannot proceed within its limits. The exact handling depends on the integration and failure type. Monitoring and human review are needed because an agent cannot safely resolve every unexpected error on its own.",
    },
    {
      q: "How do AI agents actually interact with our separate software tools?",
      a: "Agents can connect to selected business tools or data through configured APIs when those systems support the required operations. The integration design should define credentials, read and write permissions, and security controls for the environment; the available protections depend on the systems and providers involved.",
    },
    {
      q: "How is Agentic AI different from traditional workflow automation?",
      a: "Traditional automation follows predefined rules and is a good fit for predictable steps. An AI agent can interpret variable inputs and choose among configured actions, which may help with some less predictable tasks. It can also make mistakes, so its actions should be bounded, tested, and reviewed according to the risk.",
    },
    {
      q: "What information is needed to scope an agentic workflow and estimate implementation effort?",
      a: "Bring the business problem and desired outcome, a walkthrough of the current process and its exceptions, the systems and data involved, and the actions an agent may take. Agree which steps need human approval or escalation. Effort then depends on workflow complexity, number and condition of integrations, data readiness, security requirements, and the oversight needed; an estimate should follow discovery of those details.",
    },
    {
      q: "What stages and deliverables should an agentic workflow plan cover?",
      a: "A practical scope has six steps: (1) define the business problem and desired outcome; (2) document the current workflow and exceptions; (3) map required data, software, and integrations; (4) define agent responsibilities, access boundaries, and human approval or escalation points; (5) set a bounded pilot and test normal paths, edge cases, and integration failures; and (6) plan production deployment, monitoring, and handover. Deliverables can include process documentation, an integration and agent plan, exception tests, and deployment and handover documentation. Confirm the effort estimate after discovery; no fixed timeline is assumed.",
    },
  ],
  relatedResources: [
    {
      title: "AI Automation Services",
      description:
        "Explore AI consulting, workflow automation, and the wider set of AIBizmod AI services.",
      href: "/services/ai-automation",
    },
    {
      title: "Custom Software Development",
      description:
        "Explore custom business systems and applications when a workflow needs purpose-built software or integrations.",
      href: "/services/software-development",
    },
    {
      title: "AI-Powered Applications",
      description:
        "Review related AI application development capabilities for products and software workflows.",
      href: "/services/ai-automation/ai-powered-apps",
    },
  ],
};

export default function AgenticAIPage() {
  return <SubservicePageLayout data={data} />;
}
