export interface BestAiSeoAgencyIndustry {
  slug: string;
  name: string;
  icon: string;
}

export const industryMap: Record<string, BestAiSeoAgencyIndustry> = {
  'retail-ecommerce': { slug: 'retail-ecommerce', name: 'Retail & E-commerce', icon: '🛒' },
  'finance': { slug: 'finance', name: 'Finance & Banking', icon: '💰' },
  'healthcare': { slug: 'healthcare', name: 'Healthcare & Health Tech', icon: '🏥' },
  'manufacturing-logistics': { slug: 'manufacturing-logistics', name: 'Manufacturing & Logistics', icon: '🏭' },
  'saas-subscription': { slug: 'saas-subscription', name: 'SaaS & Subscription', icon: '☁️' },
  'professional-services': { slug: 'professional-services', name: 'Professional Services', icon: '💼' },
  'legal': { slug: 'legal', name: 'Legal & Compliance', icon: '⚖️' },
  'education': { slug: 'education', name: 'Education & EdTech', icon: '🎓' },
  'real-estate': { slug: 'real-estate', name: 'Real Estate & Property', icon: '🏠' },
  'hospitality': { slug: 'hospitality', name: 'Hospitality & Food Service', icon: '🏨' },
  'sales-crm': { slug: 'sales-crm', name: 'Sales & CRM', icon: '📈' },
  'hr-recruitment': { slug: 'hr-recruitment', name: 'HR & Recruitment', icon: '👥' },
  'fitness': { slug: 'fitness', name: 'Fitness & Wellness', icon: '💪' },
  'content-media': { slug: 'content-media', name: 'Content & Media', icon: '📰' },
  'customer-support': { slug: 'customer-support', name: 'Customer Support', icon: '🎧' },
};

export const BEST_AI_SEO_AGENCY_SLUGS = Object.values(industryMap).map((ind) => ind.slug);
