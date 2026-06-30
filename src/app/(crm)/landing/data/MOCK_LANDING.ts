interface PropertySpec {
	label: string;
	value: string;
	valueColor?: string;
}

interface Amenity {
	label: string;
}

interface Agent {
	id: string;
	name: string;
	role: string;
	image: string;
	dealsCount: number;
	rating: number;
	phone?: string;
	email?: string;
}

interface NeighborhoodInsight {
	title: string;
	subtitle: string;
	distance: string;
	rating: string;
}

interface PropertyHighlight {
	text: string;
}

export interface PropertyListing {
	id: string;
	title: string;
	price: number;
	currency: string;
	priceUnit: "month" | "year" | "total";
	listingType: "rent" | "sale";
	status: "Active" | "Pending" | "Sold" | "Rented";
	address: {
		line: string;
		city: string;
		area: string;
		country: string;
		coordinates: {
			lat: number;
			lng: number;
		};
	};
	listedAt: string;
	description: string;
	specs: PropertySpec[];
	amenities: Amenity[];
	images: {
		url: string;
		alt: string;
		isPrimary?: boolean;
	}[];
	videoTourUrl?: string;
	floorPlan: {
		url: string;
		label: string;
	};
	agent: Agent;
	neighborhoodInsights: NeighborhoodInsight[];
	highlights: PropertyHighlight[];
	verified: boolean;
	noHiddenFees: boolean;
}

export const landingPageData: PropertyListing[] = [
	{
		id: "prop_1029",
		title: "Hillside View House",
		price: 9200,
		currency: "USD",
		priceUnit: "month",
		listingType: "rent",
		status: "Active",
		address: {
			line: "Silver Ridge Road",
			city: "Miami",
			area: "Westside Hills",
			country: "USA",
			coordinates: {
				lat: 25.7617,
				lng: -80.1918,
			},
		},
		listedAt: "2026-06-27T10:00:00Z",
		description:
			"Beautifully designed modern home located in peaceful Westside Hills, offering stunning panoramic views of the ocean and surrounding landscape. The property features spacious open-plan interiors with floor-to-ceiling glass windows that bring in natural light and enhance the overall living experience. Built in 2019 with premium finishes and thoughtful architecture—a rare opportunity in this sought-after neighbourhood.",
		specs: [
			{
				label: "Bedrooms",
				value: "4+",
			},
			{
				label: "Bathrooms",
				value: "3",
			},
			{
				label: "Square Area",
				value: "2,400 sq ft",
			},
			{
				label: "Year Built",
				value: "2019",
			},
			{
				label: "Property Type",
				value: "House",
			},
			{
				label: "Status",
				value: "Active",
				valueColor: "text-[#2F4F4D]",
			},
		],
		amenities: [
			{
				label: "Swimming Pool",
			},
			{
				label: "Gym",
			},
			{
				label: "Parking",
			},
			{
				label: "Security",
			},
			{
				label: "Air Conditioning",
			},
			{
				label: "Garden",
			},
		],
		images: [
			{
				url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
				alt: "Hillside View House exterior",
				isPrimary: true,
			},
			{
				url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
				alt: "Interior living room",
			},
			{
				url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
				alt: "Kitchen",
			},
			{
				url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
				alt: "Bedroom",
			},
		],
		videoTourUrl: "https://example.com/videos/prop_1029.mp4",
		floorPlan: {
			url: "https://images.unsplash.com/photo-1545464693-f1798a373343?auto=format&fit=crop&w=1000&q=80",
			label: "GROUND FLOOR - 2,400 SQ FT",
		},
		agent: {
			id: "agent_55",
			name: "James Okonkwo",
			role: "Senior Property Advisor",
			image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
			dealsCount: 142,
			rating: 4.9,
			phone: "+1-305-555-0192",
			email: "james.okonkwo@kaayarealty.com",
		},
		neighborhoodInsights: [
			{
				title: "Westside Valley School",
				subtitle: "Public • Grades PK-5",
				distance: "0.8 mi",
				rating: "9/10",
			},
			{
				title: "Silver Ridge Station",
				subtitle: "Metro Transit Line",
				distance: "1.2 mi",
				rating: "5 min",
			},
			{
				title: "Oceanfront Promenade",
				subtitle: "Dining & Shopping",
				distance: "2.5 mi",
				rating: "Popular",
			},
		],
		highlights: [
			{
				text: "Verified listing, no hidden fees",
			},
			{
				text: "Premium build quality, 2019",
			},
			{
				text: "Panoramic ocean views",
			},
			{
				text: "Prime Westside Hills location",
			},
		],
		verified: true,
		noHiddenFees: true,
	},
	{
		id: "prop_1030",
		title: "Skyline Penthouse Suite",
		price: 4500000,
		currency: "USD",
		priceUnit: "total",
		listingType: "sale",
		status: "Active",
		address: {
			line: "100 Park Avenue",
			city: "New York",
			area: "Midtown Manhattan",
			country: "USA",
			coordinates: {
				lat: 40.7511,
				lng: -73.9785,
			},
		},
		listedAt: "2026-06-29T14:30:00Z",
		description:
			"An exquisite penthouse offering breathtaking views of the Manhattan skyline. This luxurious property features a wrap-around terrace, a state-of-the-art chef's kitchen, and a private elevator. Extensively renovated in 2025 with smart home technology integrated throughout.",
		specs: [
			{
				label: "Bedrooms",
				value: "3",
			},
			{
				label: "Bathrooms",
				value: "3.5",
			},
			{
				label: "Square Area",
				value: "3,200 sq ft",
			},
			{
				label: "Year Built",
				value: "2015",
			},
			{
				label: "Property Type",
				value: "Penthouse",
			},
			{
				label: "Status",
				value: "Active",
				valueColor: "text-[#2F4F4D]",
			},
		],
		amenities: [
			{
				label: "Private Terrace",
			},
			{
				label: "Doorman",
			},
			{
				label: "Smart Home System",
			},
			{
				label: "Wine Cellar",
			},
			{
				label: "Fitness Center",
			},
			{
				label: "Valet Parking",
			},
		],
		images: [
			{
				url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
				alt: "Skyline Penthouse living room",
				isPrimary: true,
			},
			{
				url: "https://images.unsplash.com/photo-1502672260266-1c1c24240f38?auto=format&fit=crop&w=800&q=80",
				alt: "Penthouse master bedroom",
			},
			{
				url: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80",
				alt: "Chef's Kitchen",
			},
			{
				url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
				alt: "Private Balcony view",
			},
		],
		videoTourUrl: "https://example.com/videos/prop_1030.mp4",
		floorPlan: {
			url: "https://images.unsplash.com/photo-1545464693-f1798a373343?auto=format&fit=crop&w=1000&q=80",
			label: "PENTHOUSE LEVEL - 3,200 SQ FT",
		},
		agent: {
			id: "agent_88",
			name: "Sarah Jenkins",
			role: "Luxury Real Estate Broker",
			image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
			dealsCount: 89,
			rating: 5.0,
			phone: "+1-212-555-0891",
			email: "sarah.jenkins@kaayarealty.com",
		},
		neighborhoodInsights: [
			{
				title: "Midtown West School",
				subtitle: "Public • Grades PK-8",
				distance: "0.5 mi",
				rating: "8/10",
			},
			{
				title: "Grand Central Terminal",
				subtitle: "Transit Hub",
				distance: "0.3 mi",
				rating: "5 min walk",
			},
			{
				title: "Bryant Park",
				subtitle: "Park & Recreation",
				distance: "0.4 mi",
				rating: "Popular",
			},
		],
		highlights: [
			{
				text: "Verified luxury listing",
			},
			{
				text: "Wrap-around terrace with skyline views",
			},
			{
				text: "Fully integrated smart home",
			},
			{
				text: "Exclusive private elevator access",
			},
		],
		verified: true,
		noHiddenFees: true,
	},
];
