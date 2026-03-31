export interface Area {
	_id: string;
	name: string;
	slug: string;
	content: string;
	image: string;
	metaTitle: string;
	metaDescription: string;
}

export const MOCK_AREAS: Area[] = [
	{
		_id: "a1",
		name: "Palm Jumeirah",
		slug: "palm-jumeirah",
		content:
			"The world's largest man-made island, a masterpiece of engineering offering an unmatched luxury lifestyle. Home to ultra-exclusive villas, private beaches, and world-class resorts like Atlantis The Royal. Residents enjoy a high-end coastal atmosphere with a focus on privacy and architectural grandeur.",
		image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&q=80",
		metaTitle: "Luxury Villas in Palm Jumeirah | Kaaya Prime Realty",
		metaDescription:
			"Discover waterfront mansions and signature villas in Palm Jumeirah, Dubai's most prestigious coastal address.",
	},
	{
		_id: "a2",
		name: "Downtown Dubai",
		slug: "downtown-dubai",
		content:
			"Known as 'The Centre of Now,' Downtown Dubai is home to the iconic Burj Khalifa, the Dubai Mall, and the Dubai Fountain. It offers a fast-paced, high-luxury urban lifestyle with sleek penthouses and prestigious corporate addresses.",
		image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80",
		metaTitle: "Downtown Dubai Penthouses | Kaaya Prime Realty",
		metaDescription:
			"Explore premium living in the heart of the city with our curated selection of Downtown Dubai apartments.",
	},
	{
		_id: "a3",
		name: "Emirates Hills",
		slug: "emirates-hills",
		content:
			"Often referred to as the 'Beverly Hills of Dubai,' Emirates Hills is a gated community consisting of bespoke mansions overlooking the Montgomerie Golf Club. It represents the pinnacle of suburban luxury and tranquility.",
		image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
		metaTitle: "Emirates Hills Mansions for Sale | Kaaya Prime",
		metaDescription:
			"Exquisite golf-course view mansions in Emirates Hills, the most established luxury community in Dubai.",
	},
	{
		_id: "a4",
		name: "Dubai Hills Estate",
		slug: "dubai-hills-estate",
		content:
			"A sustainably designed 'city within a city' built around an 18-hole championship golf course. It offers a perfect blend of modern architecture and lush greenery, popular with families seeking high-end living.",
		image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
		metaTitle: "Dubai Hills Estate Golf Villas | Kaaya Prime",
		metaDescription:
			"Modern villas and luxury townhouses in Dubai Hills Estate, the green heart of Dubai.",
	},
	{
		_id: "a5",
		name: "Jumeirah Bay Island",
		slug: "jumeirah-bay-island",
		content:
			"A seahorse-shaped island off the coast of Jumeirah, hosting the ultra-exclusive Bulgari Resort & Residences. This location offers extreme privacy and is one of the most expensive land-plots in the Middle East.",
		image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
		metaTitle: "Jumeirah Bay Island Plots & Villas | Kaaya Prime",
		metaDescription:
			"Invest in Dubai's most exclusive island community, featuring the Bulgari Lighthouse and private mansions.",
	},
	{
		_id: "a6",
		name: "Business Bay",
		slug: "business-bay",
		content:
			"Dubai's central business district, featuring striking skyscrapers and a growing residential portfolio. It is increasingly popular for luxury branded residences by Bugatti, Pagani, and Ritz-Carlton.",
		image: "https://images.unsplash.com/photo-1549944850-84e00be4203b?auto=format&fit=crop&w=1200&q=80",
		metaTitle: "Branded Residences in Business Bay | Kaaya Prime",
		metaDescription:
			"Modern architectural marvels and branded luxury apartments in Dubai's thriving business hub.",
	},
	{
		_id: "a7",
		name: "Dubai Marina",
		slug: "dubai-marina",
		content:
			"An artificial canal city carved along a two-mile stretch of Persian Gulf shoreline. It features some of the tallest residential towers in the world and offers a vibrant waterfront lifestyle with yachts, dining, and retail.",
		image: "https://images.unsplash.com/photo-1528702748617-c64d49f918af?auto=format&fit=crop&w=1200&q=80",
		metaTitle: "Waterfront Apartments Dubai Marina | Kaaya Prime",
		metaDescription:
			"High-floor luxury apartments and penthouses overlooking the marina and the Arabian Gulf.",
	},
	{
		_id: "a8",
		name: "Bluewaters Island",
		slug: "bluewaters-island",
		content:
			"A vibrant lifestyle destination featuring Ain Dubai, the world's largest observation wheel. It combines chic residential apartments with high-end retail, hospitality, and entertainment on a scenic island setting.",
		image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80",
		metaTitle: "Bluewaters Island Apartments | Kaaya Prime",
		metaDescription:
			"Experience island living with a cosmopolitan twist at Bluewaters Island, home to Ain Dubai.",
	},
	{
		_id: "a9",
		name: "Al Barari",
		slug: "al-barari",
		content:
			"A lush, green sanctuary in the desert, Al Barari is dedicated to environmental sustainability. The community features unique villas set amidst botanical gardens, lakes, and waterfalls.",
		image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
		metaTitle: "Eco-Luxury Villas in Al Barari | Kaaya Prime",
		metaDescription:
			"Find your sanctuary in Al Barari, Dubai's greenest and most tranquil luxury community.",
	},
	{
		_id: "a10",
		name: "District One (MBR City)",
		slug: "district-one-mbr-city",
		content:
			"Located in Mohammed Bin Rashid City, District One is famous for its Crystal Lagoon—the world’s largest man-made lagoon. It offers Mediterranean and Contemporary style villas within minutes of Downtown.",
		image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
		metaTitle: "Lagoon-side Living in District One | Kaaya Prime",
		metaDescription:
			"Modern villas and mansions surrounding the spectacular Crystal Lagoon in MBR City.",
	},
];
