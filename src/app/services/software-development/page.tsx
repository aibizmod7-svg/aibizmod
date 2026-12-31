import type { Metadata } from 'next';
import ServicePageLayout, {
	type ServicePageData,
	type ServiceCard,
} from '@/components/ServicePageLayout';
import TechStackCarousel, {
	SOFTWARE_DEV_ROW1,
	SOFTWARE_DEV_ROW2,
} from '@/components/ui/tech-stack-carousel';

export const metadata: Metadata = {
	title: 'Custom Software Development Services | aibizmod',
	description:
		'Custom software development services for ERP, CRM, SaaS dashboards, and internal tools. aibizmod builds integrated systems around your business workflows.',
	keywords: [
		'custom software development company',
		'bespoke software development',
		'saas development company',
		'software development company',
		'custom software development',
		'software development services',
		'ERP development',
		'CRM development',
		'enterprise software development',
		'software engineering company',
		'business software solutions',
	],
	alternates: {
		canonical: 'https://www.aibizmod.com/services/software-development',
	},
	openGraph: {
		title: 'Custom Software Development Services | aibizmod',
		description:
			'Custom software development services for ERP, CRM, SaaS dashboards, and internal tools. aibizmod builds integrated systems around your business workflows.',
		url: '/services/software-development',
	},
};

const data: ServicePageData = {
	name: 'Custom Software Development',
	tagline:
		'AIBizmod is a custom software development company for businesses whose processes no longer fit spreadsheets or off-the-shelf tools. Our custom software development services cover ERP and CRM systems, internal operations tools, SaaS dashboards, and workflow applications, with role-based access, supported API integrations, and a documented handover.',
	audienceType: 'Businesses and teams that need custom operational software, internal systems, or SaaS products',
	serviceCategory: 'Custom Software Development',
	omitGenericOffer: true,
	heroBullets: [
		'Custom software designed around your business processes, users, and data',
		'Custom ERP systems, CRM platforms, internal workflows, SaaS dashboards, and operations software',
		'Role-based access, API integrations where supported, and a documented codebase handover',
		'Serving clients in the UK, USA, and internationally',
	],
	slug: 'software-development',
	iconColor: 'text-indigo-600',

	overview: {
		headline: {
			main: 'Tailored Software.',
			highlight: 'Built Around How You Operate.',
		},
		paragraphs: [
			'Custom software development means designing and building a system around a business’s own processes, data, and user roles instead of relying only on a standard off-the-shelf product. It can be a fit when spreadsheets, disconnected tools, or generic software make important workflows difficult to manage.',
			'AIBizmod’s software development services include ERP and CRM systems, internal operations portals, SaaS dashboards, project management and billing tools, and industry-specific business applications. Practical use cases include bringing role-based records and approvals into one internal system, adapting an ERP or CRM workflow to how teams handle work, and replacing spreadsheet-based reporting with a purpose-built operational view.',
			'We design database schemas and role-based access, and build API connectors for third-party accounting, CRM, or shipping services where their APIs and access support the required integration. The project stack can include Python, Node.js, TypeScript, FastAPI, Express, PostgreSQL, Redis, Docker, and AWS, selected to fit the requirements. For workflow automation across existing tools, see our AI Automation service; for customer-facing websites and web applications, see Web Development.',
		],
		benefits: [
			'Direct Database Schema Access',
			'Custom Business Logic & Workflows',
			'Automated Internal Reporting Pipelines',
			'Role-Based Permission Controls',
			'Zero Per-Seat SaaS Subscription Fees',
			'Complete Source Code Ownership',
		],
	},

	features: [
		{
			icon: 'compass',
			title: 'Requirements Workshop',
			desc: 'We run a structured discovery session to define user roles, database entities, processing steps, and integration requirements before writing code.',
		},
		{
			icon: 'layers',
			title: 'System Architecture',
			desc: 'We map out a component diagram outlining server components, client views, database connections, and external API gateways.',
		},
		{
			icon: 'database',
			title: 'Database Design',
			desc: 'We design relational and document database schemas, setting up tables, primary keys, relationships, index mappings, and migration paths.',
		},
		{
			icon: 'shield',
			title: 'User Role Management',
			desc: 'We build role-based access control (RBAC) layers defining granular read, write, edit, and deletion permissions for different staff tiers.',
		},
		{
			icon: 'network',
			title: 'API Integrations',
			desc: 'We build custom connectors to securely synchronize data between your operations software and third-party accounting, CRM, or shipping services.',
		},
		{
			icon: 'fileText',
			title: 'Documentation Package',
			desc: 'We compile detailed API schemas, system deployment guides, database dictionaries, and onboarding documentation for your internal teams.',
		},
	],

	process: [
		{
			icon: 'compass',
			title: 'Requirements Mapping',
			desc: 'We run our workshop to outline database structure, user roles, security tiers, and integration endpoints.',
		},
		{
			icon: 'code2',
			title: 'Sprint Development',
			desc: 'We build features in 2-week iterations, providing preview updates on staging environments at the end of each sprint.',
		},
		{
			icon: 'testTube',
			title: 'Integration Testing',
			desc: 'We perform automated test suites checking authentication scopes, data sync logic, and backup systems on staging.',
		},
		{
			icon: 'rocket',
			title: 'Release & Handover',
			desc: 'We deploy the system to production, configure live credentials, hand over repository ownership, and deliver the documentation package.',
		},
	],

	techStack: [],

	faqs: [
		{
			q: 'How long does a custom software project take?',
			a: 'The schedule depends on the requirements, number of workflows, data migration, and third-party integrations. AIBizmod’s delivery process uses two-week development iterations with staging previews, so scope and progress can be reviewed as features are built.',
		},
		{
			q: 'What should we prepare before development starts?',
			a: 'Bring the business processes you want the software to support, the user roles and permissions you need, examples of current records or reports, and details of systems it may need to connect with. The requirements workshop maps database entities, processing steps, and integration needs before coding begins.',
		},
		{
			q: 'Can custom software integrate with the tools we already use?',
			a: 'AIBizmod builds API connectors to synchronize data with third-party accounting, CRM, and shipping services. During requirements analysis, we identify the systems and endpoints involved; the integration depends on the other service providing suitable API access and permissions.',
		},
		{
			q: 'Can the software scale as our workflows and data grow?',
			a: 'We design the system architecture and database around the requirements identified for the project, including its user roles, data relationships, and integrations. Future capacity depends on the workload and infrastructure; the documented codebase can also be extended as new workflows or features are defined.',
		},
		{
			q: 'What do we receive at launch, and can you maintain the software afterward?',
			a: 'The handover includes repository access, hosting configuration, database schemas, API documentation, database dictionaries, and server runbooks. AIBizmod also offers post-launch support retainers for additional features as your processes evolve; your internal developers can work from the source code and documentation too.',
		},
		{
			q: 'Can you move existing records from spreadsheets or databases?',
			a: 'We map existing records to the new database schema, transform them for the target structure, test migrations in staging, and verify data integrity before production deployment.',
		},
	],
};

const serviceCards: ServiceCard[] = [
	{
		title: 'Enterprise Software',
		image:
			'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&auto=format&fit=crop',
		bullets: ['ERP', 'CRM', 'HRMS', 'Inventory Management'],
		href: '/services/software-development/enterprise-software',
		color: '#4f46e5',
		iconKey: 'workflow',
	},
	{
		title: 'Business Applications',
		image:
			'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=800&q=80&auto=format&fit=crop',
		bullets: [
			'Workflow Automation',
			'Internal Tools',
			'Billing Systems',
			'Project Management Systems',
		],
		href: '/services/software-development/business-applications',
		color: '#0891b2',
		iconKey: 'monitor',
	},
	{
		title: 'Industry-Specific Software',
		image:
			'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80&auto=format&fit=crop',
		bullets: [
			'Healthcare Solutions',
			'Construction Solutions',
			'Logistics Solutions',
			'Education Solutions',
			'Manufacturing Solutions',
		],
		href: '/services/software-development/industry-specific-software',
		color: '#7c3aed',
		iconKey: 'settings',
	},
	{
		title: 'Software Modernization',
		image:
			'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80&auto=format&fit=crop',
		bullets: ['Legacy Migration', 'Re-engineering', 'System Upgrades'],
		href: '/services/software-development/software-modernization',
		color: '#ea580c',
		iconKey: 'refreshCw',
	},
	{
		title: 'Product Development',
		image:
			'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80&auto=format&fit=crop',
		bullets: ['MVPs', 'SaaS Products', 'Maintenance & Support'],
		href: '/services/software-development/product-development',
		color: '#e11d48',
		iconKey: 'rocket',
	},
	{
		title: 'IT Consulting & Services',
		image:
			'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80&auto=format&fit=crop',
		bullets: [
			'Digital Transformation Consulting',
			'Technology Roadmaps',
			'IT Planning',
			'Solution Architecture',
		],
		href: '/services/software-development/tech-advisory-services',
		color: '#059669',
		iconKey: 'users',
	},
	{
		title: 'AI Automation',
		image:
			'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80&auto=format&fit=crop',
		bullets: ['AI Agents', 'Workflow Automation', 'System Integrations'],
		href: '/services/ai-automation',
		subtitle: 'Automate repeatable work across existing tools.',
		description: 'Explore AI automation for recurring workflows and integrations across the business software your team already uses.',
		color: '#7c3aed',
		iconKey: 'cpu',
	},
	{
		title: 'Web Development',
		image:
			'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80&auto=format&fit=crop',
		bullets: ['Websites', 'E-commerce', 'Web Applications'],
		href: '/services/web-development',
		subtitle: 'Build customer-facing web products.',
		description: 'Explore web development for websites, e-commerce, SaaS dashboards, and web applications.',
		color: '#0891b2',
		iconKey: 'globe',
	},
];

export default function SoftwareDevelopmentPage() {
	return (
		<ServicePageLayout
			data={data}
			techStackFooter={
				<TechStackCarousel row1={SOFTWARE_DEV_ROW1} row2={SOFTWARE_DEV_ROW2} />
			}
			serviceCards={serviceCards}
		/>
	);
}
