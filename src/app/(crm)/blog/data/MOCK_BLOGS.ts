export interface BlogEntry {
	_id: string;
	title: string;
	slug: string;
	content: string;
	image: string;
	metaTitle: string;
	metaDescription: string;
	status: "Published" | "Draft" | "Archived";
	createdAt: string;
}

export const MOCK_BLOGS: BlogEntry[] = [
	{
		_id: "1",
		title: "The Rise of Sustainable Luxury in Dubai",
		slug: "sustainable-luxury-dubai",
		content: `
    <h2>Introduction</h2>
    <p>Exploring how architectural marvels are integrating <strong>vertical forests</strong> and <em>solar-glass facades</em> to redefine high-end living in the desert.</p>

    <h3>Eco-Conscious Designs</h3>
    <p>From <a href="https://example.com/dubai-developments" target="_blank" rel="noopener noreferrer">cutting-edge real estate projects</a> to eco-conscious interior designs, the city is embracing sustainability without compromising luxury.</p>

    <ul>
      <li><strong>Vertical gardens</strong> on skyscrapers</li>
      <li>Energy-efficient <em>smart homes</em></li>
      <li>Solar-paneled terraces and rooftops</li>
    </ul>

    <h3>Green Luxury Trend</h3>
    <p>This trend marks a new era of <strong>green luxury</strong> that blends <em>comfort</em> with responsibility.</p>

    <h3>Conclusion</h3>
    <p>Dubai is setting a global example for how <strong>sustainability</strong> and <em>luxury living</em> can coexist, paving the way for future developments worldwide.</p>
  `,
		image: "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?auto=format&fit=crop&w=800&q=80",
		metaTitle: "Sustainable Luxury Real Estate | Trends 2026",
		metaDescription:
			"Discover the intersection of sustainability and high-end living in Dubai's latest developments.",
		status: "Published",
		createdAt: "2026-03-25T10:00:00Z",
	},
	// {
	// 	_id: "1",
	// 	title: "The Rise of Sustainable Luxury in Dubai",
	// 	slug: "sustainable-luxury-dubai",
	// 	content:
	// 		"Exploring how architectural marvels are integrating vertical forests and solar-glass facades to redefine high-end living in the desert.",
	// 	image: "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?auto=format&fit=crop&w=800&q=80",
	// 	metaTitle: "Sustainable Luxury Real Estate | Trends 2026",
	// 	metaDescription:
	// 		"Discover the intersection of sustainability and high-end living in Dubai's latest developments.",
	// 	status: "Published",
	// 	createdAt: "2026-03-25T10:00:00Z",
	// },
	{
		_id: "2",
		title: "Penthouse Perspectives: The Palm Jumeirah Sky-Homes",
		slug: "palm-jumeirah-sky-homes",
		content:
			"A deep dive into the record-breaking sales of triplex penthouses and why ultra-high-net-worth individuals are flocking to the crescent.",
		image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
		metaTitle: "Palm Jumeirah Luxury Penthouses | Kaaya Prime",
		metaDescription:
			"Analysing the exclusive market of sky-homes on Dubai’s iconic Palm Jumeirah.",
		status: "Published",
		createdAt: "2026-03-26T08:30:00Z",
	},
	{
		_id: "3",
		title: "Branded Residences: The Fusion of Fashion and Real Estate",
		slug: "branded-residences-fashion-real-estate",
		content:
			"From Bulgari to Armani, we examine how global luxury brands are lending their aesthetic to Dubai’s most prestigious residential towers.",
		image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
		metaTitle: "Branded Residences Dubai | Luxury Property Guide",
		metaDescription:
			"Learn why branded residences are the top choice for investors in the Dubai real estate market.",
		status: "Published",
		createdAt: "2026-03-27T14:15:00Z",
	},
	{
		_id: "4",
		title: "Architectural Brutalism in Modern Villa Design",
		slug: "brutalism-modern-villa-design",
		content:
			"How raw concrete and minimalist glass structures are becoming the new hallmark of custom-built villas in Jumeirah Golf Estates.",
		image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
		metaTitle: "Modern Brutalist Villa Design | Architectural Trends",
		metaDescription:
			"Exploring the shift toward minimalist, raw materials in custom luxury villa construction.",
		status: "Draft",
		createdAt: "2026-03-28T09:00:00Z",
	},
	{
		_id: "5",
		title: "Investment Insights: Q2 2026 Market Forecast",
		slug: "dubai-real-estate-forecast-q2-2026",
		content:
			"An analytical breakdown of price-per-square-foot trends across Downtown, Dubai Marina, and the emerging Creek Harbour.",
		image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
		metaTitle: "Dubai Property Market Forecast 2026 | Investment Data",
		metaDescription:
			"Data-driven insights into the performance of Dubai’s luxury real estate sector for Q2 2026.",
		status: "Published",
		createdAt: "2026-03-29T11:45:00Z",
	},
	{
		_id: "6",
		title: "The Art of Staging: Selling a Multi-Million Dollar Home",
		slug: "art-of-staging-luxury-homes",
		content:
			"Why bespoke furniture curation and lighting design can increase the final closing price of a luxury property by up to 15%.",
		image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
		metaTitle: "Staging Luxury Properties for Sale | Seller Tips",
		metaDescription:
			"Expert tips on preparing high-end properties for the international market.",
		status: "Published",
		createdAt: "2026-03-30T16:20:00Z",
	},
	{
		_id: "7",
		title: "Off-Plan vs Ready: Navigating the Luxury Segment",
		slug: "off-plan-vs-ready-luxury-real-estate",
		content:
			"Comparing the capital appreciation potential of off-plan launches with the immediate rental yields of ready-to-move-in assets.",
		image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
		metaTitle: "Off-Plan Investment Guide Dubai | Kaaya Prime",
		metaDescription:
			"Deciding between off-plan and ready properties in the current Dubai market climate.",
		status: "Published",
		createdAt: "2026-03-31T07:10:00Z",
	},
	{
		_id: "8",
		title: "Smart Home Integration: The 2026 Tech Suite",
		slug: "smart-home-tech-luxury-real-estate",
		content:
			"From biometric entry to AI-driven climate control, see the technologies that are now standard in luxury property specifications.",
		image: "https://images.unsplash.com/photo-1558442086-8ea19a79cd4d?auto=format&fit=crop&w=1200&q=80",
		metaTitle: "Smart Home Technology in Luxury Real Estate",
		metaDescription:
			"The latest AI and automation trends defining the modern smart home experience.",
		status: "Archived",
		createdAt: "2026-03-20T12:00:00Z",
	},
	{
		_id: "9",
		title: "Designing for the Desert: Cooling the Glass Box",
		slug: "cooling-glass-architecture-dubai",
		content:
			"Innovative glazing technologies and passive cooling strategies used by top architects to maintain comfort in all-glass villas.",
		image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80",
		metaTitle: "Sustainable Desert Architecture | Cooling Strategies",
		metaDescription:
			"How architects tackle the heat challenges of modern glass-dominated villa designs.",
		status: "Published",
		createdAt: "2026-03-31T13:00:00Z",
	},
	{
		_id: "10",
		title: "The Evolution of Gated Communities in the UAE",
		slug: "evolution-gated-communities-uae",
		content:
			"A look at the shift from traditional suburbs to 'lifestyle clusters' that offer everything from lagoons to organic farms.",
		image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
		metaTitle: "Luxury Gated Communities Dubai | Lifestyle Trends",
		metaDescription:
			"Exploring the new generation of gated communities offering ultra-luxury amenities.",
		status: "Draft",
		createdAt: "2026-03-31T15:45:00Z",
	},
];
