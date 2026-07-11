export interface Career {
	_id: string;
	name: string;
	email: string;
	phone: string;
	location: string;
	cvFileName: string;
	createdAt: string;
}

export const MOCK_CAREERS: Career[] = [
	{
		_id: "car_001",
		name: "Elena Rodriguez",
		email: "elena.rodriguez@example.com",
		phone: "+971 50 123 4567",
		location: "Dubai, UAE",
		cvFileName: "Elena_Rodriguez_CV_2024.pdf",
		createdAt: "2024-03-15T10:30:00Z",
	},
	{
		_id: "car_002",
		name: "Marcus Chen",
		email: "m.chen.advisory@example.com",
		phone: "+971 55 987 6543",
		location: "Abu Dhabi, UAE",
		cvFileName: "M_Chen_Resume.docx",
		createdAt: "2024-03-14T14:45:00Z",
	},
	{
		_id: "car_003",
		name: "Sarah Jenkins",
		email: "sjenkins88@example.com",
		phone: "+44 7700 900077",
		location: "London, UK",
		cvFileName: "Sarah_Jenkins_Portfolio.pdf",
		createdAt: "2024-03-12T09:15:00Z",
	},
	{
		_id: "car_004",
		name: "Omar Al-Fayed",
		email: "omar.alfayed.realestate@example.com",
		phone: "+971 52 333 4444",
		location: "Sharjah, UAE",
		cvFileName: "Omar_AlFayed_CV.pdf",
		createdAt: "2024-03-10T16:20:00Z",
	},
	{
		_id: "car_005",
		name: "Isabella Rossi",
		email: "rossi.isa@example.com",
		phone: "+39 331 123 4567",
		location: "Milan, Italy",
		cvFileName: "IRossi_Resume.pdf",
		createdAt: "2024-03-08T11:05:00Z",
	},
	{
		_id: "car_006",
		name: "David Kim",
		email: "dkim.investments@example.com",
		phone: "+1 212 555 0198",
		location: "New York, USA",
		cvFileName: "David_Kim_CV.pdf",
		createdAt: "2024-03-05T08:30:00Z",
	},
];
