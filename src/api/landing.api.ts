import { api } from "@/lib/api";
import { getOpportunities } from "@/api/opportunities.api";
import { Opportunity } from "@/api/opportunities.api";

export interface Landing {
	_id: string;
	title: string;
	slug: string;
	content: string;
	opportunity: string,
	formType: "CONTACT" | "CONSULTATION" | "DOWNLOAD" | "NONE";
	status: "PUBLISHED" | "DRAFT" | "DISABLED";
	createdAt: string;
	updatedAt: string;
}

export const getLandingPages = async (page = 1, limit = 10) => {
	const { data } = await api.get(
		`/landing-pages/get-all?page=${page}&limit=${limit}`,
	);

	return {
		pages: data.data,
		pagination: data.pagination,
	};
};

export const searchLandingPages = async (
	title: string,
	page = 1,
	limit = 10,
) => {
	const { data } = await api.get(
		`/landing-pages/search/title?title=${title}&page=${page}&limit=${limit}`,
	);

	return {
		pages: data.data,
		pagination: data.pagination,
	};
};

export const getAllOpportunities = async (): Promise<Opportunity[]> => {
	const res = await getOpportunities(1, 100);
	return res.data;
};

export const deleteLandingPage = async (id: string) => {
	const res = await api.delete(`/landing-pages/${id}`);
	return res.data;
};

export const createLandingPage = (data: {
	title: string;
	content: string;
	opportunity?: string;
	formType: "CONTACT" | "CONSULTATION" | "DOWNLOAD" | "NONE";
	status: "PUBLISHED" | "DRAFT" | "DISABLED";
	slug: string;
}) => {
	return api.post("/landing-pages/create", data);
};

export const updateLandingPage = (
	id: string,
	data: {
		title?: string;
		content?: string;
		slug?: string;
		formType?: "CONTACT" | "CONSULTATION" | "DOWNLOAD" | "NONE";
		status?: "PUBLISHED" | "DRAFT" | "DISABLED";
		opportunity?: string;
	},
) => {
	return api.put(`/landing-pages/${id}`, data);
};
