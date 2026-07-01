import { api } from "@/lib/api";

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export interface LandingPage {
	_id: string;
	slug: string;
	title: string;
	description: string;
	price: number;
	currency: "USD" | "AED" | "EUR" | "GBP";
	priceUnit: "month" | "year" | "total";
	listingType: "rent" | "sale";
	status: "Active" | "Pending" | "Sold" | "Rented";

	address: {
		line: string;
		city: string;
		area: string;
		country: string;
	};

	specs: {
		label: string;
		value: string;
		_id?: string;
	}[];

	amenities: {
		label: string;
		_id?: string;
	}[];

	images: string[];

	floorPlan: {
		url: string;
		label: string;
	};

	agent: {
		name: string;
		role: string;
		phone: string;
		email: string;
	};

	neighborhoodInsights: {
		title: string;
		subtitle: string;
		distance: string;
		rating: string;
		_id?: string;
	}[];

	highlights: {
		text: string;
		_id?: string;
	}[];

	listedAt: string;
	createdAt: string;
	updatedAt: string;
}

export interface GetLandingResponse {
	success: boolean;
	data: LandingPage[];
	pagination: {
		total: number;
		page: number;
		totalPages: number;
		limit: number;
	};
}

export interface GetLandingByIdResponse {
	success: boolean;
	data: LandingPage;
}

export interface CreateLandingResponse {
	success: boolean;
	message: string;
	data: LandingPage;
}

export interface UpdateLandingResponse {
	success: boolean;
	message: string;
	data: LandingPage;
}

export interface DeleteLandingResponse {
	success: boolean;
	message: string;
}

/* -------------------------------------------------------------------------- */
/* GET ALL                                                                    */
/* -------------------------------------------------------------------------- */

export const getLandingPages = async () => {
	const { data } = await api.get<GetLandingResponse>("/landingpage");
	return data;
};

/* -------------------------------------------------------------------------- */
/* GET BY ID                                                                  */
/* -------------------------------------------------------------------------- */

export const getLandingPageById = async (id: string) => {
	const { data } = await api.get<GetLandingByIdResponse>(
		`/landingpage/${id}`,
	);

	return data;
};

/* -------------------------------------------------------------------------- */
/* CREATE                                                                     */
/* -------------------------------------------------------------------------- */

export const createLanding = async (payload: FormData) => {
	const { data } = await api.post<CreateLandingResponse>(
		"/landingpage",
		payload,
		{
			headers: {
				"Content-Type": "multipart/form-data",
			},
		},
	);

	return data;
};

/* -------------------------------------------------------------------------- */
/* UPDATE                                                                     */
/* -------------------------------------------------------------------------- */

export const updateLanding = async ({
	id,
	payload,
}: {
	id: string;
	payload: FormData;
}) => {
	const { data } = await api.put<UpdateLandingResponse>(
		`/landingpage/${id}`,
		payload,
		{
			headers: {
				"Content-Type": "multipart/form-data",
			},
		},
	);

	return data;
};

/* -------------------------------------------------------------------------- */
/* DELETE                                                                     */
/* -------------------------------------------------------------------------- */

export const deleteLanding = async (id: string) => {
	const { data } = await api.delete<DeleteLandingResponse>(
		`/landingpage/${id}`,
	);

	return data;
};
