import { api } from "@/lib/api";

export interface Report {
	_id: string;
	title: string;
	slug: string;
	description: string;
	fileUrl: string;
	imageUrl: string;
	type: "marketinsights" | "annualreport";
	status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
	createdAt: string;
	updatedAt: string;
}

export const getReports = async (page = 1, limit = 6) => {
	const { data } = await api.get(
		`/reports/get-all?page=${page}&limit=${limit}`,
	);

	return {
		reports: data.data,
		pagination: data.pagination,
	};
};

export const searchReports = async (title: string, page = 1, limit = 6) => {
	const { data } = await api.get(
		`/reports/search/title?title=${title}&page=${page}&limit=${limit}`,
	);

	return {
		reports: data.data,
		pagination: data.pagination,
	};
};

/* -------------------------------------------------------------------------- */
/* DELETE REPORT                                                              */
/* -------------------------------------------------------------------------- */

export const deleteReport = async (id: string) => {
	const { data } = await api.delete(`/reports/${id}`);
	return data;
};

/* -------------------------------------------------------------------------- */
/* CREATE REPORT                                                              */
/* -------------------------------------------------------------------------- */

export type CreateReportPayload = {
	title: string;
	description: string;
	image: File;
	file: File;
	type: "marketinsights" | "annualreport";
	status?: "PUBLISHED" | "DRAFT" | "ARCHIVED";
};

export const createReport = async (payload: FormData) => {
	const { data } = await api.post("/reports/create", payload, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});
	return data;
};

export type UpdateReportPayload = {
	title?: string;
	description?: string;
	file?: File | string;
	image?: File | string;
	type?: "marketinsights" | "annualreport";
	status?: "PUBLISHED" | "DRAFT" | "ARCHIVED";
};

export const updateReport = async (id: string, payload: FormData) => {
	const { data } = await api.put(`/reports/${id}`, payload, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});
	return data;
};
