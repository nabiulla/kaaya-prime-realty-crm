import { api } from "@/lib/api";

export interface CareerCV {
	url: string;
	public_id: string;
	altText: string;
}

export interface Career {
	_id: string;
	fullName: string;
	phone: string;
	email: string;
	location: string;
	cv: CareerCV;
	createdAt: string;
	updatedAt: string;
}

export interface GetCareersResponse {
	success: boolean;
	message: string;
	data: Career[];
	total: number;
	page: number;
	limit: number;
	totalPages: number;
}

/* -------------------------------------------------------------------------- */
/* Get Careers                                                                 */
/* -------------------------------------------------------------------------- */

export const getCareers = async (
	page = 1,
	limit = 10,
): Promise<GetCareersResponse> => {
	const response = await api.get("/careers", {
		params: {
			page,
			limit,
		},
	});

	return response.data;
};

/* -------------------------------------------------------------------------- */
/* Delete Career                                                               */
/* -------------------------------------------------------------------------- */

export const deleteCareer = async (id: string) => {
	const response = await api.delete(`/careers/${id}`);
	return response.data;
};
