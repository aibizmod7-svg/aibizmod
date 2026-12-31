import type { Metadata } from 'next';
import ServicePageLayout, {
	type ServicePageData,
	type ServiceCard,
} from '@/components/ServicePageLayout';
import TechStackCarousel, {
	AUTOMATION_ROW1,
	AUTOMATION_ROW2,
} from '@/components/ui/tech-stack-carousel';

export const metadata: Metadata = {
	title: 'AI Consulting & Automation Services | aibizmod',
	description:
		'AI consulting services to assess business requirements, use cases, data readiness, and implementation options, then plan integrations, testing, and improvement.',
	keywords: [
		'ai consulting company',
		'ai consulting services',
		'ai services',
		'ai implementation consulting',
		'business process automation',
		'workflow automation',
		'automation services',
		'process automation',
		'RPA services',
		'custom automation',
		'business automation',
		'zapier automation',
		'n8n automation',
		'marketing automation',
	],
	alternates: { canonical: 'https://www.aibizmod.com/services/ai-automation' },
	openGraph: {
		title: 'AI Consulting & Automation Services | aibizmod',
		description:
			'AI consulting to assess business requirements, use cases, and data readiness, then plan suitable AI solutions, integrations, testing, and improvement.',
		url: '/services/ai-automation',
	},
};

const data: ServicePageData = {
	name: 'AI Consulting & Automation',
	tagline:
		'AIBizmod is an AI consulting company that helps businesses assess where AI may fit, whether their data and systems are ready, and what kind of solution is appropriate. Our AI consulting services connect business requirements to practical AI services such as workflow automation, AI-powered applications, generative AI, and machine learning, with implementation planning shaped around the use case.',
	audienceType: 'Businesses and teams evaluating AI use cases, data readiness, and implementation options',
	serviceCategory: 'AI Consulting and AI Automation',
	omitGenericOffer: true,
	heroBullets: [
		'AI implementation consulting begins with business requirements and the problem a team needs to solve',
		'Assess candidate use cases, available data, current systems, and technical feasibility before selecting an approach',
		'For operations teams that lose hours to manual data entry and repetitive processes',
		'Plan solution architecture, integrations, testing, deployment, and ongoing improvement for suitable use cases',
		'Serving clients in the UK, USA, and internationally',
	],
	slug: 'ai-automation',
	iconColor: 'text-yellow-600',

	overview: {
		headline: {
			main: 'Eliminate Friction Points.',
			highlight: 'Automate Repetitive Workflows.',
		},
		paragraphs: [
			'Most businesses reach a point where someone is downloading a spreadsheet, copying it into another tool, and sending it somewhere else every day. That kind of manual work is slow, error-prone, and quietly expensive.',
			'AI consulting means reviewing a business problem, its users and workflows, and the available data and systems before recommending an AI approach. Discovery covers the business requirements, candidate use cases, data availability and quality, access constraints, and technical feasibility so teams can decide whether AI is appropriate and what needs to be in place first.',
			'Potential problems to assess include repetitive handoffs, difficulty finding or summarising business documents, and decisions that could benefit from patterns in historical data. Discovery helps determine whether a workflow, document, forecasting, or product use case is relevant before work is scoped.',
			'The right option depends on the need. A suitable existing AI product may be enough when it fits the workflow and integration requirements. AI automation can connect repeatable tasks across current tools. Custom AI development is more relevant when a product or workflow needs purpose-built application logic, model integration, or machine-learning capabilities. AIBizmod’s AI services include process automation, agentic and conversational systems, generative AI, AI-powered applications, and machine learning.',
			'For a viable use case, AI implementation consulting turns the requirements and feasibility findings into solution planning: architecture, data and system integrations, implementation scope, and a way to test expected outputs and failure cases. After deployment, monitoring and feedback can guide refinements; the exact work depends on the selected solution and engagement scope.',
		],
		benefits: [
			'No More Manual Copy-Pasting',
			'Error Fallback & Retry Triggers',
			'Direct CRM-to-Database Connections',
			'Weekly Automatic Report Delivery',
			'Handover Runbooks & Workflows',
			'No Licensing Cost Markup',
		],
	},

	features: [
		{
			icon: 'fileText',
			title: 'Invoice Routing',
			desc: 'We build pipelines that capture email invoices, parse metadata, write data to accounting ledgers, and trigger approvals.',
		},
		{
			icon: 'users',
			title: 'Lead Assignment Rules',
			desc: 'We automate lead distribution, capturing form inquiries, checking staff calendars, and assigning records in your CRM.',
		},
		{
			icon: 'refreshCw',
			title: 'CRM Synchronization',
			desc: 'We write real-time sync pipelines using webhooks to align data fields across HubSpot, Salesforce, or internal databases.',
		},
		{
			icon: 'barChart',
			title: 'Weekly Reporting',
			desc: 'We run cron scripts that query database metrics, generate summary files, and email PDF reports to management tables.',
		},
		{
			icon: 'bell',
			title: 'Customer Notifications',
			desc: 'We set up automated SMS or email alert triggers to notify customers immediately when their order status is updated.',
		},
		{
			icon: 'workflow',
			title: 'Approval Workflows',
			desc: 'We configure interactive slack buttons or email forms that allow managers to approve purchase requests without leaving their inbox.',
		},
	],

	process: [
		{
			icon: 'compass',
			title: 'Workflow Discovery',
			desc: 'We review the manual steps, inputs, handoffs, and exceptions, document the process step by step, and estimate hours saved before development.',
		},
		{
			icon: 'code2',
			title: 'API Integration',
			desc: 'We plan how the workflow will connect to your existing tools, then build API connectors and map webhooks, parameters, data types, and credentials inside n8n or Python scripts.',
		},
		{
			icon: 'testTube',
			title: 'Exception Testing',
			desc: 'We test scenarios like missing input fields, invalid formats, and server timeouts to verify that retry logs function.',
		},
		{
			icon: 'rocket',
			title: 'Handover & Monitor',
			desc: 'We deploy, set up runtime dashboards, train your staff, and hand over the documentation runbooks.',
		},
	],

	techStack: [],

	faqs: [
		{
			q: 'What happens if an automated workflow fails or an API goes down?',
			a: 'We build workflows with error handling. If a third-party API returns an error, the system records the log, triggers a Slack or email notification to your team, and halts the task safely so it can be re-run manually once the API is online.',
		},
		{
			q: 'Do we need to pay for automation licenses?',
			a: 'We build workflows using open-source platforms like n8n or Python scripts hosted on your own servers. This means you do not have to pay licensing fees to us, and you only pay direct utility costs to your cloud provider.',
		},
		{
			q: 'Where do we see a list of automated workflows currently running?',
			a: 'We configure a unified runtime dashboard. Your team can log in to view execution history, success rates, processing logs, and active queue states at any time.',
		},
		{
			q: 'Can you automate legacy systems that do not have an API?',
			a: 'Yes. In cases where legacy software lacks API access, we construct browser automation scripts (using Puppeteer or Selenium) that log in, navigate pages, and submit forms exactly like a human user would.',
		},
		{
			q: 'How do we identify which workflows are suitable for automation?',
			a: 'Start with recurring work that has clear inputs, repeatable steps, and a measurable manual effort, such as invoice routing, CRM lead assignment, approvals, or reporting. During workflow discovery, we review the steps and exceptions, document the process, and estimate hours saved before deciding what to build.',
		},
		{
			q: 'What does an AI automation consulting engagement include?',
			a: 'The engagement can cover workflow discovery and process documentation, implementation planning, integrations with your existing tools, exception testing, and a documented handover. The exact workflow and integration plan are shaped around the process reviewed during discovery.',
		},
	],
};

const serviceCards: ServiceCard[] = [
	{
		title: 'AI Visibility Audit',
		image:
			'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=800&q=80&auto=format&fit=crop',
		bullets: ['Benchmark', 'Roadmap'],
		href: '/services/ai-automation/ai-visibility-audit',
		tag: '01 · Diagnostic',
		subtitle: 'See how models talk about you.',
		description: 'Benchmark your brand across frontier models and chart a roadmap to owned visibility.',
		color: '#d97706',
		iconKey: 'eye',
	},
	{
		title: 'Process Automation',
		image:
			'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&q=80&auto=format&fit=crop',
		bullets: ['Workflow & Process Automation'],
		href: '/services/ai-automation/process-automation',
		tag: '02 · Workflow',
		subtitle: 'Remove the repetitive work.',
		description: 'End-to-end automation of internal workflows with human-in-the-loop checkpoints.',
		color: '#0284c7',
		iconKey: 'workflow',
	},
	{
		title: 'Conversational AI',
		image:
			'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&q=80&auto=format&fit=crop',
		bullets: ['AI Chatbots', 'Voice Agents', 'Knowledge Assistants'],
		href: '/services/ai-automation/conversational-ai',
		tag: '03 · Interface',
		subtitle: 'Agents that hold a conversation.',
		description: 'Chat, voice, and knowledge assistants deployed on your stack with your data.',
		color: '#7c3aed',
		iconKey: 'messageSquare',
	},
	{
		title: 'AI Intelligence',
		image:
			'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80&auto=format&fit=crop',
		bullets: ['Predictive Analytics', 'Recommendation Systems'],
		href: '/services/ai-automation/ai-intelligence',
		tag: '04 · Decision',
		subtitle: 'Forecast what happens next.',
		description: 'Predictive analytics and recommendation systems tuned to your operating data.',
		color: '#059669',
		iconKey: 'barChart',
	},
	{
		title: 'Agentic AI',
		image:
			'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80&auto=format&fit=crop',
		bullets: ['Goal-Oriented Agents', 'Multi-Step Workflows', 'Human Oversight'],
		href: '/services/ai-automation/agentic-ai',
		tag: '05 · Orchestration',
		subtitle: 'Coordinate multi-step tasks.',
		description: 'Plan agent workflows around defined goals, system permissions, and human review points.',
		color: '#7c3aed',
		iconKey: 'cpu',
	},
	{
		title: 'Generative AI',
		image:
			'/services/ai-automation/generative-ai.webp',
		bullets: [
			'Custom GPT Development',
			'RAG Systems',
			'LLM Integration',
			'Enterprise AI Deployment',
		],
		href: '/services/ai-automation/generative-ai',
		tag: '05 · Synthesis',
		subtitle: 'Build with frontier models.',
		description: 'Custom GPTs, retrieval pipelines, and enterprise deployment done properly.',
		color: '#e11d48',
		iconKey: 'lightbulb',
	},
	{
		title: 'AI Vision',
		image:
			'https://images.unsplash.com/photo-1561736778-92e52a7769ef?w=800&q=80&auto=format&fit=crop',
		bullets: ['Computer Vision', 'OCR Solutions'],
		href: '/services/ai-automation/ai-vision',
		tag: '06 · Perception',
		subtitle: 'Make machines see.',
		description: 'Computer vision and OCR pipelines for documents, products, and physical spaces.',
		color: '#ca8a04',
		iconKey: 'search',
	},
	{
		title: 'AI-Powered Apps',
		image:
			'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&q=80&auto=format&fit=crop',
		bullets: [
			'Custom AI Solutions',
			'Model Fine-tuning',
			'AI Integration',
			'Deployment & Monitoring',
		],
		href: '/services/ai-automation/ai-powered-apps',
		tag: '07 · Product',
		subtitle: 'Ship AI into your product.',
		description: 'Custom AI solutions from model fine-tuning through deployment and monitoring.',
		color: '#0891b2',
		iconKey: 'monitor',
	},
	{
		title: 'AI & Machine Learning (AI/ML)',
		image:
			'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80&auto=format&fit=crop',
		bullets: [
			'Predictive Analytics',
			'Resource Optimization',
			'Data Pipeline Engineering',
			'Algorithmic Decision Support',
		],
		href: '/services/ai-automation/ai-ml',
		tag: '08 · Foundation',
		subtitle: 'The ML backbone.',
		description: 'Predictive analytics, resource optimization, and data pipelines engineered for scale.',
		color: '#16a34a',
		iconKey: 'layers',
	},
	{
		title: 'Deep Learning Solutions',
		image:
			'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80&auto=format&fit=crop',
		bullets: [
			'Computer Vision',
			'Neural Network Design',
			'Spatial Pattern Recognition',
			'Safety Compliance Monitoring',
		],
		href: '/services/ai-automation/deep-learning',
		tag: '09 · Research',
		subtitle: 'Neural nets, purpose-built.',
		description: 'Computer vision, custom neural architectures, and spatial pattern recognition.',
		color: '#9333ea',
		iconKey: 'cpu',
	},
	{
		title: 'Large Language Models (LLMs)',
		image:
			'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80&auto=format&fit=crop',
		bullets: [
			'Document Intelligence',
			'RAG Systems',
			'Domain-Specific Fine-Tuning',
			'Automated Summarization',
		],
		href: '/services/ai-automation/llm',
		tag: '10 · Language',
		subtitle: 'LLMs, adapted to you.',
		description: 'Document intelligence, RAG, and domain-specific fine-tuning for production use.',
		color: '#db2777',
		iconKey: 'fileText',
	},
	{
		title: 'Custom Software Development',
		image:
			'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80&auto=format&fit=crop',
		bullets: ['Custom Business Systems', 'Internal Tools', 'SaaS Applications'],
		href: '/services/software-development',
		subtitle: 'Build software around your business workflows.',
		description: 'Explore custom software development for business systems, internal tools, and SaaS applications that need tailored workflows or integrations.',
		color: '#4f46e5',
		iconKey: 'layers',
	},
];

export default function AutomationPage() {
	return (
		<ServicePageLayout
			data={data}
			techStackFooter={
				<TechStackCarousel row1={AUTOMATION_ROW1} row2={AUTOMATION_ROW2} />
			}
			serviceCards={serviceCards}
		/>
	);
}
