import type { Metadata } from 'next';
import SubservicePageLayout, {
	type SubservicePageData,
} from '@/components/SubservicePageLayout';

export const metadata: Metadata = {
	title: 'AI Advertising & Paid Advertising Services | aibizmod',
	description:
		'Paid advertising services for Google, Meta, and LinkedIn, with campaign planning, audience targeting, budget management, conversion tracking, and human-reviewed optimization.',
	keywords: [
		'AI advertising',
		'paid advertising services',
		'digital advertising services',
		'AI-powered advertising',
		'paid advertising',
		'Google Ads',
		'PPC advertising',
		'paid search',
		'social media advertising',
		'Facebook ads',
		'LinkedIn advertising',
		'display advertising',
		'retargeting campaigns',
	],
	alternates: {
		canonical:
			'https://www.aibizmod.com/services/digital-marketing/paid-advertising',
	},
	openGraph: {
		title: 'Paid Advertising Services | Google, Meta & LinkedIn | aibizmod',
		description:
			'Campaign planning and management across Google, Meta, and LinkedIn, with conversion tracking and human-reviewed optimization.',
		url: '/services/digital-marketing/paid-advertising',
	},
};

const data: SubservicePageData = {
	name: 'Paid Advertising',
	parentName: 'Digital Marketing',
	parentSlug: 'digital-marketing',
	slug: 'paid-advertising',
	audienceType: 'Businesses seeking paid search, social media, and LinkedIn advertising campaign management',
	omitGenericOffer: true,
	tagline:
		'Digital advertising services for Google Ads, Meta Ads, and LinkedIn campaigns, with paid campaign planning, audience targeting, budget management, conversion measurement, and human-reviewed optimization. Platform AI and automation features can be used where they fit the campaign goals and available controls.',
	directAnswer: {
		question: 'What paid advertising services does AIBizmod provide, and how are campaigns measured?',
		text: 'AIBizmod provides paid advertising campaign planning and management across Google Search, Meta, and LinkedIn, including keyword and audience planning, ad messaging, budget and bid management, and conversion tracking using Google Tag Manager and platform tools. Campaign reporting covers spend, clicks, conversions, and cost per conversion; where revenue tracking is available, it can also report return on ad spend. Platform automation may assist with eligible bidding, delivery, or creative tasks, while people review targeting, budgets, tracking, and campaign changes.',
	},
	heroImage:
		'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1000&q=80&auto=format&fit=crop',

	solves: {
		challenge:
			'Many businesses run paid advertising campaigns that produce clicks but not customers. Ad spend goes to broad audiences, landing pages are not matched to the ad message, and conversion tracking is not set up correctly so there is no reliable data on what is actually working. Budget is either wasted on traffic that does not convert or scaled up before the conversion funnel is validated.',
		challengePoints: [
			'High click volume with low conversion rates because landing pages are not matched to the ad',
			'Conversion tracking not properly configured, so reported ROAS figures are unreliable',
			'Campaigns targeting audiences that are too broad to convert at acceptable cost',
			'Budget scaled before the funnel is validated, amplifying a leaky system rather than a working one',
		],
		solution:
			'We plan and manage paid campaigns around agreed conversion goals, set up and test tracking before launch, and align audiences and landing pages with each campaign. A smaller initial test can provide information for a review; any budget change is decided from the available conversion and lead-quality data.',
		solutionPoints: [
			'Conversion tracking configuration verified in Google Tag Manager before any campaign goes live',
			'Audience strategy built on customer data, intent signals, and competitor targeting',
			'Landing page brief or implementation to ensure each ad set leads to a matched, conversion-optimised page',
			'Test-and-review approach: check conversion tracking and lead quality before considering budget changes',
		],
	},

	capabilities: [
		{
			icon: 'search',
			title: 'Google Search Ads',
			description:
				'Keyword strategy, match type management, negative keyword lists, and ad copy testing for search campaigns targeting users with active purchase intent.',
			image: '/services/digital-marketing/paid-advertising-google-search-ads.webp',
			imageAlt: 'Digital Marketing Google Search Ads capability illustration.',
		},
		{
			icon: 'monitor',
			title: 'Meta Ads (Facebook and Instagram)',
			description:
				'Audience build, creative strategy, campaign structure, and funnel-stage matching across awareness, consideration, and conversion objectives on Meta',
			image: '/services/digital-marketing/paid-advertising-meta-ads-facebook-and-instagram.webp',
			imageAlt: 'Digital Marketing Meta Ads (Facebook and Instagram) capability illustration.',
		},
		{
			icon: 'users',
			title: 'LinkedIn Ads',
			description:
				'B2B campaign planning and management in LinkedIn Campaign Manager, with agreed audience criteria, messaging, budget, and conversion measurement.',
			image: '/services/digital-marketing/paid-advertising-linkedin-ads.webp',
			imageAlt: 'Digital Marketing LinkedIn Ads capability illustration.',
		},
		{
			icon: 'lineChart',
			title: 'PPC Campaign Management',
			description:
				'Ongoing bid management, budget allocation, Quality Score optimisation, and A/B testing to improve cost per click and cost per acquisition across live campaigns.',
			image: '/services/digital-marketing/paid-advertising-ppc-campaign-management.webp',
			imageAlt: 'Digital Marketing PPC Campaign Management capability illustration.',
		},
		{
			icon: 'settings',
			title: 'Conversion Tracking Setup',
			description:
				'Google Tag Manager configuration, Google Ads conversion action setup, Meta Pixel and CAPI integration, and event verification to ensure accurate attribution data.',
			image: '/services/digital-marketing/paid-advertising-conversion-tracking-setup.webp',
			imageAlt: 'Digital Marketing Conversion Tracking Setup capability illustration.',
		},
		{
			icon: 'zap',
			title: 'Retargeting Campaigns',
			description:
				'Audience segmentation and retargeting campaign builds that re-engage visitors who did not convert, with messaging matched to their stage in the buying process.',
			image: '/services/digital-marketing/paid-advertising-retargeting-campaigns.webp',
			imageAlt: 'Digital Marketing Retargeting Campaigns capability illustration.',
		}
	],

	useCases: [
		{
			industry: 'SaaS',
			title: 'Google Search Campaign for Trial Sign-Ups',
			description:
				'A SaaS company restructured their Google Search campaigns around high-intent keywords, improved landing page relevance, and reduced cost per trial sign-up by 35 percent over 90 days.',
		},
		{
			industry: 'Professional Services',
			title: 'LinkedIn Lead Generation for a Consulting Firm',
			description:
				'A B2B consulting firm used LinkedIn Ads to target finance directors at mid-market companies, generating qualified discovery call bookings at a predictable cost per lead.',
		},
		{
			industry: 'E-commerce',
			title: 'Meta Ads Funnel for a Fashion Brand',
			description:
				'A fashion retailer built a three-stage Meta funnel covering video awareness, product carousel consideration, and dynamic product retargeting, improving blended ROAS from 1.4 to 3.8.',
		},
		{
			industry: 'Healthcare',
			title: 'Google Ads for a Private Clinic',
			description:
				'A private dental clinic ran Google Search campaigns targeting high-intent treatment queries with dedicated landing pages per treatment area, generating new patient enquiries at a cost below their target.',
		},
		{
			industry: 'Property',
			title: 'Retargeting for a Property Developer',
			description:
				'A property developer used retargeting campaigns to re-engage visitors who had viewed specific development pages but not registered interest, improving enquiry volume from the same traffic.',
		},
		{
			industry: 'Education',
			title: 'Paid Acquisition for an Online Course Provider',
			description:
				'An online course provider validated a new course launch with a test spend on Google Search and Meta before committing full budget, confirming cost per enrolment was within acceptable margin.',
		},
	],

	technologies: [
		'Google Ads',
		'Meta Ads Manager',
		'LinkedIn Campaign Manager',
		'Google Analytics 4',
		'Google Tag Manager',
		'Looker Studio',
		'Hotjar',
		'Unbounce',
	],

	benefits: [
		{
			title: 'Spend Goes to Qualified Traffic',
			description:
				'Keyword and audience criteria are planned around the agreed campaign goal so the team can review which traffic is relevant and where budget is going.',
		},
		{
			title: 'Verified Conversion Measurement',
			description:
				'Conversion tracking is checked before campaign results are used in budget decisions. Platform reporting is reviewed alongside available analytics and sales records.',
		},
		{
			title: 'Landing Pages That Match the Ad',
			description:
				'Each campaign can be paired with a relevant landing page so the offer, audience, and next action are clear from ad click through conversion.',
		},
		{
			title: 'Campaign Spend Reviewed Before Changes',
			description:
				'A test-and-review approach gives the team a chance to check tracking, conversion quality, and campaign delivery before deciding whether to change the budget.',
		},
		{
			title: 'Transparent Performance Reporting',
			description:
				'Monthly reports covering spend, clicks, cost per conversion, and ROAS by campaign and ad set so you can see exactly where budget is performing and where it is not.',
		},
		{
			title: 'Retargeting Captures Missed Opportunities',
			description:
				'Where consent and platform rules allow, retargeting can reconnect with previous visitors using messages aligned to their stage in the buying process. Results depend on audience size, creative, tracking, and campaign settings.',
		},
	],

	faqs: [
		{
			q: 'What is a realistic cost per lead from Google or Meta ads?',
			a: 'There is no dependable cost-per-lead figure that applies across industries or accounts. Costs depend on the audience, competition, offer, landing page, tracking, and what counts as a qualified lead. During planning, agree a target and measurement method; use verified campaign data and lead-quality feedback to assess performance without treating a benchmark as a guarantee.',
		},
		{
			q: 'How do you handle landing pages if we do not have one for each campaign?',
			a: 'We include a landing page assessment in campaign setup. If existing pages are not matched to the ad content or conversion goal, we can provide a brief for your development team or scope dedicated landing pages as part of the engagement.',
		},
		{
			q: 'How much budget do you recommend starting with?',
			a: 'The starting ad budget depends on the campaign goal, audience size, location, competition, expected conversion volume, and your ability to test and follow up on leads. We scope a test budget against those factors and keep platform spend separate from any campaign management fee. No starting budget guarantees sufficient results or a particular cost per lead.',
		},
		{
			q: 'Do you charge a percentage of ad spend or a fixed management fee?',
			a: 'We charge a fixed monthly management fee rather than a percentage of ad spend. Platform advertising spend is separate and is paid directly through your advertising account.',
		},
		{
			q: 'What does paid campaign reporting include, and how can we use it?',
			a: 'Reports can show spend, clicks, conversions, and cost per conversion by campaign. Where revenue tracking is available, reporting can include return on ad spend. Review results alongside the agreed conversion goal and lead quality where that information is available. Check tracking before using platform-reported figures to make budget decisions.',
		},
		{
			q: 'How does AI support paid advertising, and who controls campaign decisions?',
			a: 'AI-powered advertising features in Google Ads AI Max can support search-term matching and asset customization in Search campaigns; Meta Advantage+ can automate supported campaign decisions such as audience, placement, and budget. These platform features are considered only where they fit the campaign goal and settings. A person remains responsible for campaign objectives, budget limits, exclusions, conversion definitions, and review of search terms, audiences, ads, and reported outcomes. Automation does not guarantee lower costs or more conversions.',
		},
		{
			q: 'How do you choose and review campaign audiences?',
			a: 'For Search, planning can use query intent, keyword themes, match types, and negative keywords. For social and LinkedIn campaigns, audience criteria are agreed against the campaign goal and available first-party data. The team reviews platform delivery, exclusions, conversion tracking, consent requirements, and lead quality where CRM outcomes are available.',
		},
		{
			q: 'How is campaign optimization handled?',
			a: 'Review starts with verified conversion tracking and the agreed goal. The team can then assess spend, search terms or audience delivery, bids, creative, landing-page fit, and conversion or lead-quality data. Changes are made and measured over an agreed review period; performance is not guaranteed.',
		},
		{
			q: 'What happens during paid campaign implementation?',
			a: 'The work begins by confirming campaign goals, audiences, offers, budget, platform access, and the conversion action to measure. The team maps campaign structure and landing-page needs, configures ads and tracking in the agreed accounts, checks events before launch, then monitors delivery and reports against the agreed measures. Timing depends on account access, creative and landing-page readiness, tracking requirements, and campaign scope.',
		},
	],
	relatedResources: [
		{
			title: 'Digital Marketing Services',
			description: 'See how paid campaigns fit with search, content, social, email, and performance measurement.',
			href: '/services/digital-marketing',
		},
		{
			title: 'Search Marketing',
			description: 'Compare paid search with SEO and AI search visibility work.',
			href: '/services/digital-marketing/search-marketing',
		},
		{
			title: 'AI Automation',
			description: 'Explore business workflow automation and implementation services.',
			href: '/services/ai-automation',
		},
		{
			title: 'Performance Insights',
			description: 'Explore GA4, conversion tracking, funnel analysis, and reporting services that help assess marketing performance.',
			href: '/services/digital-marketing/performance-insights',
		},
	],
};

export default function PaidAdvertisingPage() {
	return <SubservicePageLayout data={data} />;
}
