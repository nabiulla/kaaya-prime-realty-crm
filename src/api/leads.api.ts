import { api } from "@/lib/api";

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export interface Lead {
	_id: string;
	name: string;
	email: string;
	phone: string;
	message: string;
	source: string;
	page: string;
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
/* GET ALL LEADS                                                              */
/* -------------------------------------------------------------------------- */

export interface GetLeadsResponse {
	success: boolean;
	message: string;
	data: Lead[];
	pagination: Pagination;
}

export const getLeads = async (
	page = 1,
	limit = 10,
): Promise<GetLeadsResponse> => {
	const { data } = await api.get<GetLeadsResponse>(
		`/lead/get-all?page=${page}&limit=${limit}`,
	);

	return data;
};

/* -------------------------------------------------------------------------- */
/* DELETE LEAD                                                                */
/* -------------------------------------------------------------------------- */

export interface DeleteLeadResponse {
	success: boolean;
	message: string;
	data: {
		deletedId: string;
	};
}

export const deleteLead = async (id: string): Promise<DeleteLeadResponse> => {
	const { data } = await api.delete<DeleteLeadResponse>(`/lead/${id}`);
	return data;
};

/* -------------------------------------------------------------------------- */
/* SEARCH BY NAME                                                             */
/* -------------------------------------------------------------------------- */

export interface SearchLeadResponse {
	success: boolean;
	message: string;
	data: Lead[];
	pagination: Pagination;
}

export const searchLeadsByName = async (
	name: string,
	page: number,
	limit: number,
): Promise<SearchLeadResponse> => {
	const { data } = await api.get<SearchLeadResponse>(`/lead/search/name`, {
		params: { name, page, limit },
	});

	return data;
};

/* -------------------------------------------------------------------------- */
/* GET LEADS BY DATE                                                          */
/* -------------------------------------------------------------------------- */

export interface GetLeadsByDateResponse {
	success: boolean;
	message: string;
	data: Lead[];
}

export const getLeadsByDate = async (
	startDate?: string,
	endDate?: string,
): Promise<GetLeadsByDateResponse> => {
	const { data } = await api.get<GetLeadsByDateResponse>(
		"/lead/lead-by-date",
		{
			params: {
				startDate,
				endDate,
			},
		},
	);

	return data;
};
