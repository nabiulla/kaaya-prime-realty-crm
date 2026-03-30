export interface Lead {
	_id: string;
	name: string;
	email: string;
	phone: string;
	message: string;
	source: string;
	page: string;
	createdAt: string;
}

export const MOCK_LEADS: Lead[] = [
	{
		_id: "1",
		name: "Arjun Sharma",
		email: "arjun@kaayaprime.com",
		phone: "+91 98765 43210",
		message: "Interested in the luxury villa project.",
		source: "Google",
		page: "/villas",
		createdAt: "2026-03-25",
	},
	{
		_id: "2",
		name: "Priya Patel",
		email: "priya.p@realty.com",
		phone: "+91 88888 12345",
		message: "Requesting a site visit for Sunday.",
		source: "Direct",
		page: "/contact",
		createdAt: "2026-03-28",
	},
	{
		_id: "3",
		name: "Vikram Malhotra",
		email: "v.malhotra@global.com",
		phone: "+91 99000 11223",
		message: "Looking for a 4BHK penthouse with sea view.",
		source: "Instagram",
		page: "/penthouses",
		createdAt: "2026-03-29",
	},
	{
		_id: "4",
		name: "Ananya Iyer",
		email: "ananya.iyer@techly.in",
		phone: "+91 77665 54433",
		message: "Can you share the floor plan for the Sky-Garden units?",
		source: "Google",
		page: "/floor-plans",
		createdAt: "2026-03-29",
	},
	{
		_id: "5",
		name: "Rohan Mehra",
		email: "rohan@mehraventures.com",
		phone: "+91 91234 56789",
		message: "Interested in bulk investment for the new phase.",
		source: "LinkedIn",
		page: "/investors",
		createdAt: "2026-03-30",
	},
	{
		_id: "6",
		name: "Saira Khan",
		email: "saira.design@studio.com",
		phone: "+91 95550 10203",
		message: "Inquiry regarding the commercial retail spaces.",
		source: "Facebook",
		page: "/commercial",
		createdAt: "2026-03-30",
	},
	{
		_id: "7",
		name: "Kabir Das",
		email: "k.das@outlook.com",
		phone: "+91 81002 93847",
		message: "Do you offer customized interior packages?",
		source: "Direct",
		page: "/amenities",
		createdAt: "2026-03-30",
	},
	{
		_id: "8",
		name: "Meera Reddy",
		email: "meera.reddy@gmail.com",
		phone: "+91 70011 22334",
		message: "Searching for a gated community near the tech park.",
		source: "Google",
		page: "/location",
		createdAt: "2026-03-30",
	},
	{
		_id: "9",
		name: "Aditya Verma",
		email: "aditya.v@finserve.co",
		phone: "+91 99887 76655",
		message: "Need details on the down payment and EMI schemes.",
		source: "LinkedIn",
		page: "/pricing",
		createdAt: "2026-03-30",
	},
	{
		_id: "10",
		name: "Ishani Bose",
		email: "ishani.b@heritage.in",
		phone: "+91 88990 01122",
		message: "Is the model flat ready for viewing?",
		source: "Instagram",
		page: "/contact",
		createdAt: "2026-03-30",
	},
];
