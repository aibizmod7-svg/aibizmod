import type { Metadata } from 'next';
import SubservicePageLayout, {
	type SubservicePageData,
} from '@/components/SubservicePageLayout';

export const metadata: Metadata = {
	title: 'AI Data Analytics Services | Predictive Models | aibizmod',
	description:
		'AI data analytics services for business data analysis, forecasting, anomaly detection, customer segmentation, and recommendations, based on available data and validated for the intended decision.',
	keywords: [
		'AI for data analytics',
		'data analysis AI',
		'AI data analytics',
		'AI business analytics',
		'business data analysis',
		'predictive analytics',
		'machine learning',
		'AI recommendations',
		'predictive models',
		'business intelligence',
	],
	alternates: {
		canonical: 'https://www.aibizmod.com/services/ai-automation/ai-intelligence',
	},
	openGraph: {
		title: 'AI Data Analytics Services | Predictive Models | aibizmod',
		description:
			'AI data analysis and predictive analytics for defined business questions, with model outputs delivered through supported APIs, dashboards, or insight digests.',
		url: '/services/ai-automation/ai-intelligence',
	},
};

const data: SubservicePageData = {
	name: 'AI Data Analytics & Predictive Intelligence',
	parentName: 'AI Automation',
	parentSlug: 'ai-automation',
	slug: 'ai-intelligence',
	tagline:
		'AI data analytics applies statistical and machine-learning methods to business data to identify patterns, estimate likely outcomes, and rank recommendations. The service covers predictive models, anomaly detection, customer segmentation, demand forecasting, recommendation systems, and scheduled insight delivery. Results depend on the available data and must be evaluated for the decision they support.',
	directAnswer: {
		question: 'What should you look for in a predictive analytics or machine-learning provider?',
		text: 'Look for a provider that assesses whether your historical data can answer a clearly defined business question, selects a suitable predictive or recommendation approach, and explains how it will validate results and communicate model limits. Confirm how outputs will integrate with your systems, how data access and security will be handled, and who owns, deploys, monitors, and maintains the model.',
	},
	heroImage:
		'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1000&q=80&auto=format&fit=crop',

	solves: {
		challenge:
			"Most businesses have more historical data than they can interpret. Operations generate logs, transaction records, customer behaviour data, and support history, but the insights stay buried because the tools used to view them only show what already happened. Teams make decisions based on last month's numbers rather than what is likely to happen next.",
		challengePoints: [
			'Difficulty identifying trends across historical business records',
			'Customer or operational patterns that are hard to spot in routine reports',
			'Forecasts needed for planning inventory, staffing, or capacity',
			'A need to rank leads, recommendations, or exceptions using available signals',
		],
		solution:
			'We start with a defined business question and assess the relevant data for completeness, quality, permissions, and suitability. Where a model is appropriate, we can build and deploy a forecast, anomaly flag, customer segment, risk score, or ranked recommendation and explain its limitations. Outputs can be delivered through API endpoints or dashboard integrations, as described on this page.',
		solutionPoints: [
			'Custom predictive models trained on your historical data',
			'Output delivered as API endpoints or dashboard integrations',
			'Anomaly detection to flag unusual patterns for investigation',
			'Recommendation engines that personalise actions per customer or user',
		],
	},

	capabilities: [
		{
			icon: 'lineChart',
			title: 'Predictive Analytics',
			description:
				'Build models that forecast demand, revenue, customer churn, or operational metrics using patterns in your historical records.',
			image: '/services/ai-automation/ai-intelligence-predictive-analytics.webp',
			imageAlt: 'AI Automation Predictive Analytics capability illustration.',
		},
		{
			icon: 'target',
			title: 'Recommendation Systems',
			description:
				'Serve personalised product recommendations, content suggestions, or next-best actions based on individual user behaviour and history.',
			image: '/services/ai-automation/ai-intelligence-recommendation-systems.webp',
			imageAlt: 'AI Automation Recommendation Systems capability illustration.',
		},
		{
			icon: 'eye',
			title: 'Anomaly Detection',
			description:
				'Flag unusual values or patterns in financial transactions, system performance, or operational data for investigation; a flag requires validation and does not establish a cause.',
			image: '/services/ai-automation/ai-intelligence-anomaly-detection.webp',
			imageAlt: 'AI Automation Anomaly Detection capability illustration.',
		},
		{
			icon: 'users',
			title: 'Customer Segmentation',
			description:
				'Cluster customers by purchasing behaviour, engagement level, or lifetime value to inform targeted retention and acquisition strategies.',
			image: '/services/ai-automation/ai-intelligence-customer-segmentation.webp',
			imageAlt: 'AI Automation Customer Segmentation capability illustration.',
		},
		{
			icon: 'barChart',
			title: 'Demand Forecasting',
			description:
				'Model future demand for inventory, staffing, or capacity planning using seasonal patterns, trend lines, and external signals.',
			image: '/services/ai-automation/ai-intelligence-demand-forecasting.webp',
			imageAlt: 'AI Automation Demand Forecasting capability illustration.',
		},
		{
			icon: 'bell',
			title: 'Automated Insight Delivery',
			description:
				'Schedule model outputs as digests or alerts, delivered automatically to the right stakeholders on whatever cadence is useful.',
			image: '/services/ai-automation/ai-intelligence-automated-insight-delivery.webp',
			imageAlt: 'AI Automation Automated Insight Delivery capability illustration.',
		}
	],

	useCases: [
		{
			industry: 'Operations',
			title: 'Demand and Capacity Forecasting',
			description:
				'Using suitable historical demand or workload records, a model can estimate future volume for planning. Teams should review missing periods, seasonal changes, and forecast uncertainty before adjusting stock, staffing, or capacity.',
		},
		{
			industry: 'Customer Analytics',
			title: 'Customer Segmentation and Recommendations',
			description:
				'Available purchase or engagement records can be analyzed to group customers or rank relevant next actions. A business team checks that the groups are meaningful, permitted for the intended use, and suitable before acting on them.',
		},
		{
			industry: 'Finance and Operations',
			title: 'Anomaly and Pattern Review',
			description:
				'A model can flag records or operational measures that differ from an established baseline. A flagged item is a prompt for investigation, not proof of fraud, failure, or a specific cause.',
		},
		{
			industry: 'Illustrative Example (Synthetic Data)',
			title: 'Trend Analysis with Synthetic Monthly Orders',
			description:
				'Illustrative example using synthetic data: a table of monthly order counts by product and region can be checked for missing values and compared across periods. A forecast may help a planner review possible seasonal demand, but the planner verifies the source data and uncertainty before making a stock or staffing decision. This is not a client project or a reported result.',
		},
		{
			industry: 'Business Reporting',
			title: 'Scheduled Insight Delivery',
			description:
				'Validated model outputs such as forecast values, ranked items, or anomaly flags can be delivered as an API response, dashboard integration, or scheduled digest for review by the responsible team.',
		},
	],

	technologies: [
		'Python',
		'scikit-learn',
		'TensorFlow',
		'PyTorch',
		'XGBoost',
		'pandas',
		'Jupyter',
		'PostgreSQL',
		'AWS SageMaker',
		'FastAPI',
		'Plotly',
	],

	benefits: [
		{
			title: 'Support Earlier Risk Review',
			description:
				'Forecasts or anomaly flags may help teams investigate a potential issue earlier, depending on data coverage and model performance.',
		},
		{
			title: 'Reduce Guesswork in Planning',
			description:
				'Forecasts provide one evidence source for planning and should be considered alongside operational context and human judgment.',
		},
		{
			title: 'Personalisation at Scale',
			description:
				'Recommendation systems can rank suggestions from available data; teams remain responsible for deciding whether and how to use them.',
		},
		{
			title: 'Review Potential Churn Risk',
			description:
				'A churn model may surface accounts for further review when historical data contains useful signals; it cannot guarantee advance identification.',
		},
		{
			title: 'Continuous Improvement',
			description:
				'Monitoring can identify changes in data or model performance and inform whether retraining or other changes are appropriate.',
		},
		{
			title: 'Actionable Outputs',
			description:
				'Depending on scope, outputs may be delivered through API endpoints, scored lists, or automated digests for use in existing workflows.',
		},
	],

	faqs: [
		{
			q: 'What data do you need to build a predictive model?',
			a: 'The data needed depends on the question. It may include relevant historical records, clearly defined outcomes, consistent dates or identifiers, and enough examples to test the intended pattern. There is no single minimum time period that suits every task. A data assessment should check coverage, missing values, access permissions, and whether the available records can support a useful evaluation.',
		},
		{
			q: 'How accurate are the predictions typically?',
			a: 'There is no general accuracy figure that applies to every business or model. Evaluation should use representative held-out data and measures that fit the decision, such as forecast error, precision and recall, or ranking quality. Results should include uncertainty, limitations, and comparison with a simple baseline before a model is used operationally.',
		},
		{
			q: 'Do you deliver the model as code we can run ourselves, or as a hosted service?',
			a: 'We can deliver either. If you have a data engineering team, we provide the trained model code, training scripts, and inference API. If you want a managed solution, we deploy the model to a cloud endpoint and handle retraining on a schedule.',
		},
		{
			q: 'Can AI analytics make business decisions without a person?',
			a: 'Model outputs can support analysis, but they should not be treated as a decision by themselves. A responsible team interprets the output, checks the underlying data and uncertainty, and decides whether an action is appropriate. Sensitive or high-impact decisions need suitable human review and access controls.',
		},
		{
			q: 'How often do models need to be retrained?',
			a: 'The cadence depends on how quickly the data and business patterns change. Monitor input data and model performance, then decide whether retraining is warranted based on documented thresholds and review. A fixed monthly or quarterly schedule is not appropriate for every model.',
		},
		{
			q: 'How should a provider choose between forecasting, anomaly detection, and recommendation models?',
			a: 'Choose based on the decision the business needs to make: forecasting estimates future demand or other metrics, anomaly detection flags unusual patterns, and recommendation systems rank relevant products, content, or next actions. Ask the provider to explain why the approach fits your outcome and available data, what its limitations are, and how results will be evaluated against historical outcomes before implementation.',
		},
		{
			q: 'How should a provider validate and explain a model?',
			a: 'Ask how the provider will test predictions against known historical outcomes, choose measures relevant to the business decision, and report uncertainty and limitations. They should explain what signals influence an output and where human review is needed, rather than presenting a score as a guaranteed result.',
		},
		{
			q: 'How are data access, privacy, deployment, monitoring, and model ownership handled?',
			a: 'Before implementation, agree what data the model needs, where it will be processed, who can access it, and how it will connect to your systems. Confirm where the model will run, how output quality and changing data patterns will be monitored, who handles updates or retraining, and whether you receive the model code, training scripts, and integration documentation. The page’s existing delivery options include model code with an inference API or deployment to a cloud endpoint.',
		},
	],
	relatedResources: [
		{
			title: 'AI & Machine Learning (AI/ML)',
			description: 'Explore machine-learning services for pattern detection, forecasting, and routine decision support.',
			href: '/services/ai-automation/ai-ml',
		},
		{
			title: 'Marketing Performance Insights',
			description: 'Review GA4 tracking, conversion measurement, funnel analysis, and Looker Studio marketing dashboards.',
			href: '/services/digital-marketing/performance-insights',
		},
		{
			title: 'Project Controls Power BI Reporting',
			description: 'See the existing Power BI reporting template for defined schedule and cost data workflows.',
			href: '/services/microsoft-stack/project-controls-power-bi',
		},
		{
			title: 'Process Automation',
			description: 'See how automated workflows connect existing tools for operational tasks such as invoice routing, approvals, and reporting.',
			href: '/services/ai-automation/process-automation',
		},
	],
};

export default function AIIntelligencePage() {
	return <SubservicePageLayout data={data} />;
}
