export interface Opportunity {
	_id: string;
	title: string;
	slug: string;
	description: string;
	location: string;
	images: string[];
	status: string;
	createdAt: string;
}

export const MOCK_OPPORTUNITIES: Opportunity[] = [
	{
		_id: "101",
		title: "Azure Bay Residencies",
		slug: "azure-bay-residencies",
		description:
			"Premium waterfront development with 45 luxury units and private docking.",
		location: "Mumbai, South Coastal",
		images: [
			"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&ar=16:9&q=80",
			"https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&ar=16:9&q=80",
			"https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&ar=16:9&q=80",
		],
		status: "Active",
		createdAt: "2026-03-10",
	},
	{
		_id: "102",
		title: "The Vertical Forest",
		slug: "the-vertical-forest",
		description:
			"Sustainable skyscraper featuring 2000+ species of plants and smart-grid integration.",
		location: "Bangalore, Tech Hub",
		images: [
			"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&ar=16:9&q=80",
		],
		status: "Under Review",
		createdAt: "2026-03-15",
	},
	{
		_id: "103",
		title: "Echo Valley Villas",
		slug: "echo-valley-villas",
		description:
			"Secluded hilltop villas with infinity pools and 360-degree mountain views.",
		location: "Pune, Sahyadri Range",
		images: [
			"https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&ar=16:9&q=80",
		],
		status: "Sold Out",
		createdAt: "2026-03-18",
	},
	{
		_id: "104",
		title: "Onyx Business Square",
		slug: "onyx-business-square",
		description:
			"Grade-A commercial space with LEED Platinum certification and heli-pad.",
		location: "Gurugram, Cyber City",
		images: [
			"https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&ar=16:9&q=80",
		],
		status: "Active",
		createdAt: "2026-03-22",
	},
	{
		_id: "105",
		title: "The Marigold Estate",
		slug: "the-marigold-estate",
		description:
			"Heritage-inspired luxury township spread across 50 acres of landscaped gardens.",
		location: "Jaipur, Golden Triangle",
		images: [
			"https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=800&ar=16:9&q=80",
		],
		status: "Upcoming",
		createdAt: "2026-03-28",
	},
	{
		_id: "106",
		title: "Skyline Loft Phase II",
		slug: "skyline-loft-phase-ii",
		description:
			"Industrial style lofts for the modern urban professional with high ceilings.",
		location: "Hyderabad, HITEC City",
		images: [
			"https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=800&ar=16:9&q=80",
		],
		status: "Active",
		createdAt: "2026-03-29",
	},
	{
		_id: "107",
		title: "Obsidian Heights",
		slug: "obsidian-heights",
		description:
			"Minimalist black-facade apartments overlooking the central business district.",
		location: "Chennai, OMR",
		images: [
			"https://images.unsplash.com/photo-1475855581690-80accde3ae2b?auto=format&fit=crop&w=800&ar=16:9&q=80",
		],
		status: "Active",
		createdAt: "2026-03-30",
	},
	{
		_id: "108",
		title: "Terra Cotta Enclave",
		slug: "terra-cotta-enclave",
		description:
			"Luxury eco-resort style living with sustainable mud-brick architecture.",
		location: "Goa, North Coast",
		images: [
			"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&ar=16:9&q=80",
		],
		status: "Active",
		createdAt: "2026-03-30",
	},
	{
		_id: "109",
		title: "Prism Corporate Park",
		slug: "prism-corporate-park",
		description:
			"Modern office complex with all-glass architecture and communal tech-zones.",
		location: "Noida, Sector 62",
		images: [
			"https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&ar=16:9&q=80",
		],
		status: "Upcoming",
		createdAt: "2026-03-30",
	},
	{
		_id: "110",
		title: "The Ivory Pavillion",
		slug: "the-ivory-pavillion",
		description:
			"Exclusive banquet and event space with colonial-era design influences.",
		location: "Kolkata, Park Street",
		images: [
			"https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&ar=16:9&q=80",
		],
		status: "Under Review",
		createdAt: "2026-03-30",
	},
];
