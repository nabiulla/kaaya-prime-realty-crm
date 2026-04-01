export interface LandingPageData {
	_id: string;
	title: string;
	slug: string;
	content: string;
	formType: "Contact" | "Consultation" | "Download" | "None";
	status: "Published" | "Draft" | "Disabled";
}

export const MOCK_LANDING_PAGES: LandingPageData[] = [
	{
		_id: "lp_001",
		title: "Winter Advisory 2026",
		slug: "winter-advisory",
		content: `
			<h3>Winter Advisory 2026</h3>
			<p>Comprehensive architectural guidelines for <strong>high-altitude</strong> residential structures during peak frost seasons.</p>
			
			<ul>
				<li>Use thermal insulation materials</li>
				<li>Ensure proper roof slope for snow</li>
				<li>Install double-glazed windows</li>
			</ul>

			<p><em>Download full documentation for detailed engineering specs.</em></p>
		`,
		formType: "Download",
		status: "Published",
	},
	{
		_id: "lp_002",
		title: "Project Consultation",
		slug: "book-consult",
		content:
			"Schedule a one-on-one session with our lead architects to discuss site feasibility and spatial planning.",
		formType: "Consultation",
		status: "Published",
	},
	{
		_id: "lp_003",
		title: "General Inquiry",
		slug: "contact",
		content:
			"Have a question regarding our portfolio or methodology? Our team is available for all general correspondence.",
		formType: "Contact",
		status: "Draft",
	},
	{
		_id: "lp_004",
		title: "Old Marketing Archive",
		slug: "archive-2025",
		content:
			"Historical records of the 2025 seasonal campaigns and preliminary conceptual sketches.",
		formType: "None",
		status: "Disabled",
	},
	{
		_id: "lp_005",
		title: "Sustainable Urbanism E-Book",
		slug: "green-cities-guide",
		content:
			"Request access to our latest research paper on integrating vertical gardens into metropolitan facades.",
		formType: "Download",
		status: "Published",
	},
	{
		_id: "lp_006",
		title: "Brutalist Revival Webinar",
		slug: "brutalist-series",
		content:
			"A deep dive into the raw aesthetics of concrete and its modern thermal application in arid climates.",
		formType: "Consultation",
		status: "Published",
	},
	{
		_id: "lp_007",
		title: "Studio Newsletter Signup",
		slug: "newsletter",
		content:
			"Stay updated with our studio's progress, new project acquisitions, and architectural philosophy.",
		formType: "Contact",
		status: "Published",
	},
	{
		_id: "lp_008",
		title: "Modular Housing Concept",
		slug: "modular-living",
		content:
			"Exploring the efficiency of prefabricated structural modules in high-density urban environments.",
		formType: "None",
		status: "Draft",
	},
	{
		_id: "lp_009",
		title: "Corporate HQ Proposal",
		slug: "corporate-design",
		content:
			"Bespoke workspace solutions focused on employee wellbeing and biophilic design principles.",
		formType: "Consultation",
		status: "Disabled",
	},
	{
		_id: "lp_010",
		title: "Materiality & Light Study",
		slug: "light-study-pdf",
		content:
			"A visual essay on the interaction of natural light with stone, timber, and glass surfaces.",
		formType: "Download",
		status: "Published",
	},
];
