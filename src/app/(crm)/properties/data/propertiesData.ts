export interface FullPropertyProfile {
	id: string;
	title: string;
	slug: string;
	price: string;
	status: "For Rent" | "For Buy";
	type: "Apartment" | "House" | "Condo" | "Villa" | "Townhouse";
	location: string;
	description: string;
	imageUrl: string;
	images: string[];
	specs: {
		label: string;
		value: string;
	}[];
	amenities: string[];
	floorPlanUrl: string;
	videoUrl?: string;
}

export const premiumPropertiesData: FullPropertyProfile[] = [
	{
		id: "1",
		title: "Hillside View House",
		slug: "hillside-view-house",
		price: "$9,200",
		status: "For Rent",
		type: "House",
		location: "Miami",
		description:
			"Hillside View House is a beautifully designed modern home located in the peaceful Westside Hills, offering stunning panoramic views of ocean and surrounding landscape. The property features spacious open-plan interiors with glass windows that bring in natural light and enhance the overall living experience.",
		imageUrl:
			"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
		images: [
			"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
			"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
		],
		specs: [
			{
				label: "Address",
				value: "Silver Ridge Road, Westside Hills, Miami",
			},
			{ label: "Bedrooms", value: "4+" },
			{ label: "Bathrooms", value: "3" },
			{ label: "Square Area", value: "2,400 sq ft" },
			{ label: "Year Built", value: "2019" },
			{ label: "Property Type", value: "House" },
			{ label: "Status", value: "Active" },
		],
		amenities: [
			"Swimming Pool",
			"Gym",
			"Parking",
			"Security",
			"Air Conditioning",
			"Garden",
		],
		floorPlanUrl:
			"https://images.unsplash.com/photo-1545464693-f1798a373343?auto=format&fit=crop&w=1000&q=80",
		videoUrl: "https://www.youtube.com/embed/y9j-BL5ocW8",
	},
	{
		id: "2",
		title: "Modern Hillside Home",
		slug: "modern-hillside-home",
		price: "$58,000",
		status: "For Buy",
		type: "House",
		location: "Los Angeles",
		description:
			"Perched on a premium hillside enclave, this modern architectural masterwork brings sophisticated minimalism to life. Features towering floor-to-ceiling glass systems, smart climate configuration, clean zero-edge pool designs, and an extensive custom deck layout ready for hosting guests.",
		imageUrl:
			"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
		images: [
			"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
			"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
		],
		specs: [
			{
				label: "Address",
				value: "Sunset Boulevard, Crestview Heights, Los Angeles",
			},
			{ label: "Bedrooms", value: "3" },
			{ label: "Bathrooms", value: "2" },
			{ label: "Square Area", value: "3,100 sq ft" },
			{ label: "Year Built", value: "2022" },
			{ label: "Property Type", value: "House" },
			{ label: "Status", value: "Active" },
		],
		amenities: [
			"Swimming Pool",
			"Gym",
			"Parking",
			"Smart Automation",
			"Wine Cellar",
			"Terrace",
		],
		floorPlanUrl:
			"https://images.unsplash.com/photo-1545464693-f1798a373343?auto=format&fit=crop&w=1000&q=80",
		videoUrl: "https://www.youtube.com/embed/LXb3EKWsInQ",
	},
	{
		id: "3",
		title: "Contemporary Luxury Villa",
		slug: "contemporary-luxury-villa",
		price: "$120,000",
		status: "For Buy",
		type: "Villa",
		location: "San Francisco",
		description:
			"An ultra-premium modern coastal villa standing high above the bay. Built with pristine organic stone details and masterfully hidden structural support, the vast double-height living room layout transitions invisibly to outdoor amenities, offering unmatched, sharp sky silhouettes.",
		imageUrl:
			"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
		images: [
			"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
			"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
		],
		specs: [
			{ label: "Address", value: "Pacific Heights Ridge, San Francisco" },
			{ label: "Bedrooms", value: "4+" },
			{ label: "Bathrooms", value: "4" },
			{ label: "Square Area", value: "4,500 sq ft" },
			{ label: "Year Built", value: "2021" },
			{ label: "Property Type", value: "Villa" },
			{ label: "Status", value: "Active" },
		],
		amenities: [
			"Infinity Pool",
			"Private Gym",
			"Triple Garage",
			"Security 24/7",
			"Solar System",
			"Chef's Kitchen",
		],
		floorPlanUrl:
			"https://images.unsplash.com/photo-1545464693-f1798a373343?auto=format&fit=crop&w=1000&q=80",
		videoUrl: "https://www.youtube.com/embed/tO01J-M3g0U",
	},
	{
		id: "4",
		title: "Historic Grand Estate",
		slug: "historic-grand-estate",
		price: "$85,000",
		status: "For Buy",
		type: "House",
		location: "New York",
		description:
			"An elegant classic heritage estate brought up to modern standards. Featuring refined architectural crown molding work, private security gates, sprawling landscaped gardens, and beautifully preserved wood finishes alongside fully modernized premium appliances.",
		imageUrl:
			"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
		images: [
			"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
			"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
		],
		specs: [
			{
				label: "Address",
				value: "Old Westbury Lane, Long Island, New York",
			},
			{ label: "Bedrooms", value: "4+" },
			{ label: "Bathrooms", value: "5" },
			{ label: "Square Area", value: "5,200 sq ft" },
			{ label: "Year Built", value: "1935" },
			{ label: "Property Type", value: "House" },
			{ label: "Status", value: "Active" },
		],
		amenities: [
			"Sprawling Garden",
			"Guest House",
			"Gated Driveway",
			"Library Room",
			"Fireplaces",
			"Wine Vault",
		],
		floorPlanUrl:
			"https://images.unsplash.com/photo-1545464693-f1798a373343?auto=format&fit=crop&w=1000&q=80",
		// Purposefully leaving videoUrl out of this one to test the optional (?) fallback
	},
	{
		id: "5",
		title: "Skyline Urban Penthouse",
		slug: "skyline-urban-penthouse",
		price: "$14,500",
		status: "For Rent",
		type: "Apartment",
		location: "Chicago",
		description:
			"This top-floor luxury penthouse delivers breathtaking urban horizons overlooking Lake Michigan and the downtown skyline. Boasting custom-designed industrial accents, exposed concrete details, an exquisite marble island kitchen, and full smart-home ambient controls.",
		imageUrl:
			"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
		images: [
			"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
			"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
		],
		specs: [
			{
				label: "Address",
				value: "Michigan Avenue Tower, Near North Side, Chicago",
			},
			{ label: "Bedrooms", value: "3" },
			{ label: "Bathrooms", value: "3" },
			{ label: "Square Area", value: "2,850 sq ft" },
			{ label: "Year Built", value: "2024" },
			{ label: "Property Type", value: "Apartment" },
			{ label: "Status", value: "Active" },
		],
		amenities: [
			"24/7 Concierge",
			"Rooftop Terrace",
			"Heated Floors",
			"Private Elevator Access",
			"EV Charging Station",
			"Fitness Studio",
		],
		floorPlanUrl:
			"https://images.unsplash.com/photo-1545464693-f1798a373343?auto=format&fit=crop&w=1000&q=80",
		videoUrl: "https://www.youtube.com/embed/9xwazD5SyVg",
	},
	{
		id: "6",
		title: "Mirage Desert Oasis",
		slug: "mirage-desert-oasis",
		price: "$95,000",
		status: "For Buy",
		type: "Villa",
		location: "Phoenix",
		description:
			"An absolute architectural statement completely nested within the desert stone terrain. Built out of rammed earth walls and sleek structural steel frameworks, it offers deep shade canopies, an expansive infinity edge lap pool, and a dedicated observation stargazing deck.",
		imageUrl:
			"https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
		images: [
			"https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
			"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
		],
		specs: [
			{
				label: "Address",
				value: "Saguaro Ridge Trail, Paradise Valley, Phoenix",
			},
			{ label: "Bedrooms", value: "4+" },
			{ label: "Bathrooms", value: "4" },
			{ label: "Square Area", value: "4,100 sq ft" },
			{ label: "Year Built", value: "2023" },
			{ label: "Property Type", value: "Villa" },
			{ label: "Status", value: "Active" },
		],
		amenities: [
			"Desert Scaping Yard",
			"Observation Deck",
			"Infinity Pool",
			"Solar Panel Grid",
			"Outdoor Kitchen",
			"Spa Room",
		],
		floorPlanUrl:
			"https://images.unsplash.com/photo-1545464693-f1798a373343?auto=format&fit=crop&w=1000&q=80",
		videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
	},
	{
		id: "7",
		title: "Ecotone Botanical Condo",
		slug: "ecotone-botanical-condo",
		price: "$4,200",
		status: "For Rent",
		type: "Condo",
		location: "Seattle",
		description:
			"Embrace modern sustainable living in this beautifully integrated urban greenhouse condo. Built with full green-certified materials, smart air circulation filters, natural wood finishes, and a massive glass enclosed terrace garden that lets you enjoy plants year-round.",
		imageUrl:
			"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
		images: [
			"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
			"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
		],
		specs: [
			{ label: "Address", value: "Pine Street, Capitol Hill, Seattle" },
			{ label: "Bedrooms", value: "2" },
			{ label: "Bathrooms", value: "2" },
			{ label: "Square Area", value: "1,350 sq ft" },
			{ label: "Year Built", value: "2020" },
			{ label: "Property Type", value: "Condo" },
			{ label: "Status", value: "Active" },
		],
		amenities: [
			"Terrace Conservatory",
			"LEED Certified Energy",
			"Bicycle Storage Vault",
			"Compost Integration",
			"Rainwater Filtration",
			"Coworking Lounge",
		],
		floorPlanUrl:
			"https://images.unsplash.com/photo-1545464693-f1798a373343?auto=format&fit=crop&w=1000&q=80",
		videoUrl: "https://www.youtube.com/embed/jNQXAC9IVRw",
	},
	{
		id: "8",
		title: "Meridian Waterfront Row",
		slug: "meridian-waterfront-row",
		price: "$72,500",
		status: "For Buy",
		type: "Townhouse",
		location: "Boston",
		description:
			"A rare brick-and-beam classic maritime townhouse sitting directly over the harbor pier. Blends rich brick masonry structures with ultra modern updates like custom floating steel staircases, integrated linear fireplaces, and a deep-water private yacht slip.",
		imageUrl:
			"https://images.unsplash.com/photo-16006566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
		images: [
			"https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
			"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
			"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
		],
		specs: [
			{ label: "Address", value: "Commercial Wharf, North End, Boston" },
			{ label: "Bedrooms", value: "3" },
			{ label: "Bathrooms", value: "3.5" },
			{ label: "Square Area", value: "2,600 sq ft" },
			{ label: "Year Built", value: "2018" },
			{ label: "Property Type", value: "Townhouse" },
			{ label: "Status", value: "Active" },
		],
		amenities: [
			"Private Boat Slip",
			"Exposed Brick Walls",
			"Wine Cellar Vault",
			"Steam Shower Cabin",
			"Attached Garage Space",
			"Waterfront Board Walk",
		],
		floorPlanUrl:
			"https://images.unsplash.com/photo-1545464693-f1798a373343?auto=format&fit=crop&w=1000&q=80",
		videoUrl: "https://www.youtube.com/embed/XqZsoesa55w",
	},
];
