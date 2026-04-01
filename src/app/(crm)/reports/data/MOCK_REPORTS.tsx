export type ReportStatus = "Published" | "Draft" | "Archived";

export interface Report {
	_id: string;
	title: string;
	slug: string;
	description: string;
	fileUrl: string;
	image: string;
	status: ReportStatus;
}

export const MOCK_REPORTS: Report[] = [
	{
		_id: "1",
		title: "Annual Sustainability Report 2025",
		slug: "annual-sustainability-report-2025",
		description:
			"A comprehensive look at our environmental impact and carbon footprint reduction strategies for the upcoming fiscal year.",
		fileUrl: "/reports/annual-2025.pdf",
		image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
		status: "Published",
	},
	{
		_id: "2",
		title: "Quarterly Market Analysis Q1",
		slug: "quarterly-market-analysis-q1",
		description:
			"Deep dive into regional real estate trends and investment opportunities within the luxury sector across global hubs.",
		fileUrl: "/reports/q1-market-analysis.pdf",
		image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=2340&auto=format&fit=crop",
		status: "Published",
	},
	{
		_id: "3",
		title: "Urban Development Insights",
		slug: "urban-development-insights",
		description:
			"Examining the shift towards biophilic design and smart infrastructure in modern metropolitan areas.",
		fileUrl: "/reports/urban-insights-2025.pdf",
		image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2340&auto=format&fit=crop",
		status: "Draft",
	},
	{
		_id: "4",
		title: "Future of Modular Housing",
		slug: "future-of-modular-housing",
		description:
			"Technical whitepaper on the scalability of modular construction and its impact on affordable luxury living.",
		fileUrl: "/reports/modular-housing.pdf",
		image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2340&auto=format&fit=crop",
		status: "Published",
	},
	{
		_id: "5",
		title: "ESG Compliance Framework",
		slug: "esg-compliance-framework",
		description:
			"Internal guidelines for maintaining Environmental, Social, and Governance standards across all development projects.",
		fileUrl: "/reports/esg-framework.pdf",
		image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2342&auto=format&fit=crop",
		status: "Archived",
	},
	{
		_id: "6",
		title: "Global Supply Chain Audit",
		slug: "global-supply-chain-audit",
		description:
			"An assessment of raw material sourcing and ethical labor practices within our construction pipelines.",
		fileUrl: "/reports/supply-chain-2024.pdf",
		image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2340&auto=format&fit=crop",
		status: "Archived",
	},
	{
		_id: "7",
		title: "Biophilic Design Case Study",
		slug: "biophilic-design-case-study",
		description:
			"Results from our pilot project incorporating vertical forests and natural lighting in high-rise residential units.",
		fileUrl: "/reports/biophilic-case-study.pdf",
		image: "https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=2334&auto=format&fit=crop",
		status: "Published",
	},
	{
		_id: "8",
		title: "Smart City Infrastructure 2026",
		slug: "smart-city-infrastructure-2026",
		description:
			"Exploring the integration of IoT and AI in traffic management and energy distribution for our upcoming master plans.",
		fileUrl: "/reports/smart-city-draft.pdf",
		image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2340&auto=format&fit=crop",
		status: "Draft",
	},
	{
		_id: "9",
		title: "Commercial Real Estate Outlook",
		slug: "commercial-real-estate-outlook",
		description:
			"Projections on office space demand and the evolution of hybrid work environments in major financial districts.",
		fileUrl: "/reports/cre-outlook.pdf",
		image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2340&auto=format&fit=crop",
		status: "Published",
	},
	{
		_id: "10",
		title: "Renewable Energy Integration",
		slug: "renewable-energy-integration",
		description:
			"A feasibility study on solar and geothermal energy implementation for zero-carbon luxury villas.",
		fileUrl: "/reports/renewable-energy.pdf",
		image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2340&auto=format&fit=crop",
		status: "Published",
	},
];
