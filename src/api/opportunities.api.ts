import { api } from "@/lib/api";

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export interface Opportunity {
	_id: string;
	title: string;
	slug: string;
	description: string;
	location: string;
	images: string[];
	status: "ACTIVE" | "INACTIVE";
	createdAt: string;
	updatedAt: string;
}

export interface Pagination {
	page: number;
	limit: number;
	total: number;
	totalPages: number;
}

/* -------------------------------------------------------------------------- */
/* GET OPPORTUNITIES                                                          */
/* -------------------------------------------------------------------------- */

export interface GetOpportunitiesResponse {
	success: boolean;
	message: string;
	data: Opportunity[];
	pagination?: Pagination;
}

export const getOpportunities = async (
	page = 1,
	limit = 10,
): Promise<GetOpportunitiesResponse> => {
	const { data } = await api.get<GetOpportunitiesResponse>(
		`/opportunities/get-all?page=${page}&limit=${limit}`,
	);

	return data;
};

/* -------------------------------------------------------------------------- */
/* GET AREAS                                                          */
/* -------------------------------------------------------------------------- */

export interface Area {
	_id: string;
	name: string;
	slug: string;
	description: string;
	image: string;
	opportunities: string[];
}

export const getAreas = async (): Promise<Area[]> => {
	const { data } = await api.get("/areas/get-all");

	const sortedAreas: Area[] = data.data.sort((a: Area, b: Area) =>
		a.name.localeCompare(b.name),
	);

	return sortedAreas;
};

/* -------------------------------------------------------------------------- */
/* CREATE OPPORTUNITY                                                         */
/* -------------------------------------------------------------------------- */

export interface CreateOpportunityPayload {
	title: string;
	description: string;
	location: string;
	status?: "ACTIVE" | "UPCOMING" | "SOLD OUT" | "UNDER REVIEW";
	images?: File[];
}

export const createOpportunity = async (payload: CreateOpportunityPayload) => {
	const formData = new FormData();

	formData.append("title", payload.title);
	formData.append("description", payload.description);
	formData.append("location", payload.location);

	if (payload.status) {
		formData.append("status", payload.status);
	}

	payload.images?.forEach((file) => {
		formData.append("images", file);
	});

	const { data } = await api.post("/opportunities/create", formData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});

	return data;
};

/* -------------------------------------------------------------------------- */
/* UPDATE OPPORTUNITY                                                         */
/* -------------------------------------------------------------------------- */

export interface UpdateOpportunityPayload {
	id: string;
	title?: string;
	description?: string;
	location?: string;
	status?: "ACTIVE" | "UPCOMING" | "SOLD OUT" | "UNDER REVIEW";
	images?: File[];
	deleteImages?: string[];
}

export const updateOpportunity = async (payload: UpdateOpportunityPayload) => {
	const formData = new FormData();

	if (payload.title) formData.append("title", payload.title);
	if (payload.description)
		formData.append("description", payload.description);
	if (payload.location) formData.append("location", payload.location);
	if (payload.status) formData.append("status", payload.status);

	payload.images?.forEach((file) => {
		formData.append("images", file);
	});

	payload.deleteImages?.forEach((url) => {
		formData.append("deleteImages", url);
	});

	const { data } = await api.put(`/opportunities/${payload.id}`, formData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});

	return data;
};

/* -------------------------------------------------------------------------- */
/* DELETE OPPORTUNITY                                                         */
/* -------------------------------------------------------------------------- */

export const deleteOpportunity = async (id: string) => {
	const { data } = await api.delete<{ success: boolean; message: string }>(
		`/opportunities/${id}`,
	);
	return data;
};

/* -------------------------------------------------------------------------- */
/* SEARCH OPPORTUNITIES BY TITLE                                              */
/* -------------------------------------------------------------------------- */

export interface SearchOpportunitiesResponse {
	success: boolean;
	message: string;
	data: Opportunity[];
	pagination: Pagination;
}

export const searchOpportunitiesByTitle = async (
	title: string,
	page: number,
	limit: number,
): Promise<SearchOpportunitiesResponse> => {
	const { data } = await api.get<SearchOpportunitiesResponse>(
		`/opportunities/search/title`,
		{
			params: { title, page, limit },
		},
	);
	return data;
};
