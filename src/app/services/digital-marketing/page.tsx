import type { Metadata } from 'next';
import ServicePageLayout, {
	type ServicePageData,
	type ServiceCard,
} from '@/components/ServicePageLayout';
import TechStackCarousel, {
	DIGITAL_MARKETING_ROW1,
	DIGITAL_MARKETING_ROW2,
} from '@/components/ui/tech-stack-carousel';

export const metadata: Metadata = {
	title: 'Digital Marketing Services | SEO, GEO & Paid Ads | aibizmod',
	description:
		'Digital marketing services across SEO, GEO, paid, social, email and analytics, with AI search visibility audits and human-reviewed marketing strategy.',
	keywords: [
		'digital marketing services',
		'seo services uk',
		'geo optimization',
		'generative engine optimization',
		'ai seo services',
		'ai marketing',
		'ai digital marketing',
		'ai marketing services',
		'ai driven digital marketing',
		'ai marketing tools',
		'ai tools for marketing',
		'digital marketing',
		'digital marketing agency',
		'SEO services',
		'GA4 setup',
		'Looker Studio',
		'technical SEO',
		'ppc management',
		'google ads agency',
	],
	alternates: { canonical: 'https://www.aibizmod.com/services/digital-marketing' },
	openGraph: {
		title: 'Digital Marketing Services | aibizmod',
		description:
			'Digital marketing services across SEO, GEO, paid, social, email and analytics, with AI search visibility audits and human-reviewed marketing strategy.',
		url: '/services/digital-marketing',
	},
};

const data: ServicePageData = {
	name: 'Digital Marketing',
	tagline:
		'For businesses in the UK, USA, and internationally that need accurate measurement before spending on campaigns, we set up tracking plans, perform technical search audits, build Looker Studio dashboards, and map keywords for paid and organic campaigns. You receive clear attribution data so every marketing decision is based on what is actually working.',
	audienceType: 'Businesses and marketing teams seeking SEO, AI search visibility, paid campaigns, content, and performance measurement',
	serviceCategory: 'Digital Marketing Services',
	omitGenericOffer: true,
	heroBullets: [
		'Measure marketing spend by connecting campaign and GA4 conversion data with qualified-lead and sales outcomes, then compare cost and revenue at each funnel stage.',
		'AIBizmod combines SEO services with GA4 and Google Tag Manager conversion tracking so businesses can review organic traffic, enquiries, and lead outcomes where CRM data is available.',
		'For businesses that need accurate measurement before spending on campaigns',
		'Tracking plans, technical search audits, Looker Studio dashboards, and keyword maps for paid and organic campaigns',
		'Clear attribution data so every marketing decision is based on what is actually working',
		'Serving clients in the UK, USA, and internationally',
	],
	slug: 'digital-marketing',
	iconColor: 'text-emerald-600',
	directAnswer: {
		question: 'How should a business compare SEO, paid search, and AI visibility services?',
		text: 'Compare them by the discovery goal, measurement method, time horizon, and cost model. SEO builds organic search visibility through technical and content work; paid search runs budgeted campaigns with targeting and conversion tracking; AI visibility work assesses whether your business is found, understood, or cited in AI-generated answers and identifies gaps. Choose based on where your customers search, then measure each channel with outcomes suited to it.',
	},
	comparison: {
		heading: 'SEO, Paid Search, or AI Visibility?',
		intro: 'These services address different discovery paths. Compare what each is designed to do, how it is measured, and what ongoing work or spend it involves.',
		columns: [
			{ label: 'SEO', href: '/services/digital-marketing/search-marketing' },
			{ label: 'Paid Search', href: '/services/digital-marketing/paid-advertising' },
			{ label: 'AI Visibility', href: '/services/ai-automation/ai-visibility-audit' },
		],
		rows: [
			{
				factor: 'Purpose',
				values: [
					'Improve discoverability in organic search through technical SEO, on-page work, and useful content.',
					'Promote offers in paid search campaigns using targeting, budget, and conversion tracking.',
					'Assess whether a business is retrieved, cited, mentioned, or recommended in selected AI answer experiences, then identify visibility gaps.',
				],
			},
			{
				factor: 'Time horizon',
				values: [
					'An ongoing programme; technical and content improvements are intended to build organic visibility over time.',
					'Campaign activity is tied to active ads and budget; reports can be reviewed during a campaign.',
					'Visibility can be benchmarked periodically across a defined prompt set and AI platforms; results can vary as systems and sources change.',
				],
			},
			{
				factor: 'Measurement',
				values: [
					'Organic rankings, Search Console impressions and clicks, traffic, and tracked enquiries or sales.',
					'Spend, clicks, conversions, cost per lead or acquisition, and return on ad spend where revenue is tracked.',
				'Retrieval, citations, mentions, and recommendations across the selected prompts and answer platforms.',
				],
			},
			{
				factor: 'Cost model',
				values: [
					'Scoped technical, content, and reporting work; ongoing effort depends on the site and programme.',
					'Advertising spend plus campaign setup or management work; platform spend is separate from service fees.',
				'An audit or optimisation scope, with any ongoing monitoring defined separately.',
				],
			},
			{
				factor: 'Consider it when',
				values: [
					'Customers use traditional search and the site needs stronger technical foundations or relevant organic content.',
					'You want to run targeted campaigns with a defined budget and trackable conversion actions.',
				'Customers may use AI answer engines and you want to understand whether your business appears in those answers.',
				],
			},
		],
	},

	overview: {
		headline: {
			main: 'Measured Foundations.',
			highlight: 'Predictable Growth.',
		},
		paragraphs: [
			"A lot of marketing spend goes out before anyone has checked whether tracking works. Tags fire on the wrong pages, conversions get missed, and dashboards show vanity traffic instead of real leads.",
			'We fix tracking foundations with GA4 and GTM audits, repair search indexing errors, build real-time Looker Studio dashboards, and optimize presence across traditional search and emerging AI answer engines.',
			'AI marketing tools can help teams group keyword and audience signals into research themes, plan or review content against search intent, surface SEO patterns, summarise performance data, and compare campaign signals. People still validate data quality and audience fit, review content, and make decisions about strategy, targeting, and budget. AIBizmod’s AI marketing services focus on AI search visibility audits and AI SEO, AEO, and GEO; our wider SEO, content, paid campaign, and analytics work uses human review alongside Search Console, GA4, GTM, and platform data.',
			'Measure the funnel from spend and visits to enquiries, qualified leads, customers, and revenue. Cost per lead is spend divided by leads; qualified lead rate is qualified leads divided by all leads; conversion rate compares completed actions with the relevant preceding funnel stage. Customer acquisition cost compares acquisition costs with new customers, while return on ad spend compares revenue attributed to paid ads with ad spend. Keep the time period, channels, and attribution rules consistent when comparing results.',
			'Lead volume alone does not show lead quality. Where CRM lead stages and sales outcomes are available, use consistent qualification and customer statuses to distinguish raw enquiries from qualified opportunities and closed sales. GA4 and GTM conversion tracking can record campaign sources and key actions; when downstream outcomes are available to the reporting setup, campaign reports and Looker Studio dashboards can place them alongside spend. Treat attribution as an estimate: multiple touchpoints, consent choices, missing identifiers, and incomplete CRM updates can affect which channel receives credit.',
		],
		benefits: [
			'Accurate GA4 & Conversion Attribution',
			'Fixed Search Console Indexing Errors',
			'Custom GTM Event Tracking Setup',
			'Unified Dashboards in Looker Studio',
			'Structured Paid Campaign Frameworks',
			'AI Search Visibility Across Answer Engines (GEO)',
		],
	},

	features: [
		{
			icon: 'target',
			title: 'Tracking Plan',
			desc: 'We map out Google Tag Manager custom variables, tags, triggers, and datalayers to track specific clicks, form submissions, and purchases.',
		},
		{
			icon: 'search',
			title: 'Audit Report',
			desc: 'We run a technical review of Google Search Console and crawling tools to identify broken page links, metadata gaps, and indexing issues.',
		},
		{
			icon: 'lineChart',
			title: 'Reporting Dashboard',
			desc: 'We build custom Looker Studio dashboards connecting GA4, Google Search Console, and paid ad platforms into a single view.',
		},
		{
			icon: 'layers',
			title: 'Campaign Structure',
			desc: 'We compile search campaign ad groups, write targeted text ads, set up keyword matches, and configure bid limits.',
		},
		{
			icon: 'globe',
			title: 'SEO Recommendations',
			desc: 'We write specific recommendations for page headings, URL routing, site loading speed optimizations, and JSON-LD structured schemas.',
		},
		{
			icon: 'mail',
			title: 'Conversion Tracking',
			desc: 'We configure conversion parameters in Google Ads, Meta Pixel, and Google Analytics 4 to track outbound responses.',
		},
	],

	process: [
		{
			icon: 'search',
			title: 'Analytics & SEO Audit',
			desc: 'We review your existing GA4 tags, Search Console errors, and current search visibility to document technical issues.',
		},
		{
			icon: 'target',
			title: 'Tracking & Campaign Mapping',
			desc: 'We design a spreadsheet detailing your keyword map, Looker Studio layout, and GTM tracking plan.',
		},
		{
			icon: 'code2',
			title: 'Implementation',
			desc: 'We set up tracking tags, build dashboards in Looker Studio, fix Search Console sitemap issues, and structure paid ad groups.',
		},
		{
			icon: 'lineChart',
			title: 'Review & Verification',
			desc: 'We run test conversions to verify that GA4 and Google Ads capture transaction events correctly.',
		},
	],

	techStack: [],

	faqs: [
		{
			q: 'What deliverables do we receive from a digital marketing setup?',
			a: 'You receive ownership of custom Looker Studio dashboards, configured Google Tag Manager and GA4 accounts, a documented tracking plan spreadsheet, a Search Console audit report PDF, and your live search campaign structure files.',
		},
		{
			q: 'Do you buy ad space directly on our behalf?',
			a: 'No. We configure and manage the campaigns directly within your own Google Ads or Meta developer accounts. You register your payment details with the platforms directly, so you pay only for direct click cost with no markups from us.',
		},
		{
			q: 'Why is Google Search Console auditing important?',
			a: "Search Console is the direct link between Google's crawling engine and your website. Auditing identifies errors like slow loading pages, broken redirection paths, missing canonical links, and formatting bugs that block Google from index listing.",
		},
		{
			q: 'How do you verify that conversion tracking is functioning correctly?',
			a: 'We use Tag Assistant and browser development consoles to run real-time transaction simulations on your staging website. We verify that specific tag headers fire and that the correct transaction values are received in GA4 and ad dashboards.',
		},
		{
			q: 'How can we tell whether a campaign is generating qualified leads rather than just more enquiries?',
			a: 'Agree what makes a lead qualified and apply the same status definition to each campaign. Compare total enquiries with qualified leads and later sales outcomes using CRM stages where available, then report cost per lead alongside qualified lead rate and cost per qualified lead. This separates lead volume from lead quality; the result depends on consistent tracking and CRM updates.',
		},
		{
			q: 'Which metrics should we use to connect marketing spend with sales?',
			a: 'Use cost per lead for enquiry efficiency, qualified lead rate to show the share of enquiries that meet your criteria, conversion rates between funnel stages, and customer acquisition cost to compare acquisition costs with new customers. For paid campaigns, return on ad spend compares attributed revenue with ad spend. Review these with campaign and GA4 conversion reporting, and use CRM lead stages or sales records where available to check downstream quality and revenue.',
		},
		{
			q: 'Should a business choose SEO, paid search, or AI visibility, or combine them?',
			a: 'Choose based on where customers look for solutions and what you need to learn or improve. SEO supports organic discovery, paid search supports budgeted campaigns with conversion tracking, and AI visibility work measures presence in selected AI answers. Businesses can use more than one when their audiences use multiple discovery paths; define separate measures for each and connect them to the same qualified-lead or sales outcomes where tracking allows.',
		},
		{
			q: 'Can an agency improve SEO and track leads through GA4?',
			a: 'Yes. AIBizmod provides SEO work alongside GA4 and Google Tag Manager audits, conversion tracking, and Looker Studio reporting. Review organic sessions and landing-page performance alongside configured enquiry events in GA4. GA4 events show tracked actions; where CRM qualification stages or sales outcomes are available, review them alongside analytics to assess lead quality and downstream results. Attribution can be incomplete, so use consistent event definitions and reporting periods.',
		},
		{
			q: 'How can AI support digital marketing, and where does AIBizmod use it?',
			a: 'AI tools can help organise keyword and audience research, review content themes, summarise performance signals, and compare campaign patterns. AIBizmod’s AI-focused marketing services cover AI search visibility audits and AI SEO, AEO, and GEO. Marketing specialists review the data and make decisions about content, targeting, and budgets.',
		},
	],
};

const serviceCards: ServiceCard[] = [
	{
		title: 'Search Marketing',
		image:
			'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=800&q=80&auto=format&fit=crop',
		bullets: ['SEO', 'GEO', 'Local SEO', 'Technical SEO'],
		href: '/services/digital-marketing/search-marketing',
		color: '#0891b2',
		iconKey: 'search',
	},
	{
		title: 'Paid Advertising',
		image:
			'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80&auto=format&fit=crop',
		bullets: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'PPC Management'],
		href: '/services/digital-marketing/paid-advertising',
		color: '#e11d48',
		iconKey: 'megaphone',
	},
	{
		title: 'Social Media Marketing',
		image:
			'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&q=80&auto=format&fit=crop',
		bullets: [
			'Social Media Management',
			'Content Creation',
			'Influencer Marketing',
		],
		href: '/services/digital-marketing/social-media-marketing',
		color: '#7c3aed',
		iconKey: 'messageSquare',
	},
	{
		title: 'Brand Content',
		image:
			'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80&auto=format&fit=crop',
		bullets: [
			'Content Marketing',
			'Blog Writing',
			'Copywriting',
			'Case Studies',
		],
		href: '/services/digital-marketing/brand-content',
		color: '#d97706',
		iconKey: 'pencil',
	},
	{
		title: 'Email & Lifecycle Marketing',
		image:
			'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=800&q=80&auto=format&fit=crop',
		bullets: [
			'Email Campaigns',
			'Marketing Automation',
			'Lead Nurturing',
			'Customer Retention',
		],
		href: '/services/digital-marketing/email-lifecycle-marketing',
		color: '#ea580c',
		iconKey: 'mail',
	},
	{
		title: 'Performance Insights',
		image:
			'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?w=800&q=80&auto=format&fit=crop',
		bullets: ['Analytics', 'Conversion Optimization', 'Funnel Analysis'],
		href: '/services/digital-marketing/performance-insights',
		color: '#16a34a',
		iconKey: 'barChart',
	},
	{
		title: 'AI Visibility Audit',
		image:
			'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80&auto=format&fit=crop',
		bullets: ['AI Ranking', 'Citation Gap Analysis', 'GEO Roadmap'],
		href: '/services/ai-automation/ai-visibility-audit',
		color: '#7c3aed',
		iconKey: 'activity',
	},
];

export default function DigitalMarketingPage() {
	return (
		<ServicePageLayout
			data={data}
			techStackFooter={
				<TechStackCarousel
					row1={DIGITAL_MARKETING_ROW1}
					row2={DIGITAL_MARKETING_ROW2}
				/>
			}
			serviceCards={serviceCards}
		/>
	);
}
