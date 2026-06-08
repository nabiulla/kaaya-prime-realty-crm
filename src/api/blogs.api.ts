import { api } from "@/lib/api";

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export interface Blog {
	_id: string;
	title: string;
	slug: string;
	content: string;
	image: string;
	metaTitle: string;
	metaDescription: string;
	category:
		| "Architecture"
		| "Interior Design"
		| "Market Trends"
		| "Luxury Lifestyle";
	status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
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
/* GET ALL BLOGS                                                              */
/* -------------------------------------------------------------------------- */

export interface GetAllBlogsResponse {
	success: boolean;
	message: string;
	data: Blog[];
	pagination: Pagination;
}

export const getAllBlogs = async (
	page = 1,
	limit = 6,
): Promise<GetAllBlogsResponse> => {
	const response = await api.get("/blogs/get-all", {
		params: { page, limit },
	});
	return response.data;
};

/* -------------------------------------------------------------------------- */
/* SEARCH BLOGS BY TITLE                                                      */
/* -------------------------------------------------------------------------- */

export interface SearchBlogsResponse {
	success: boolean;
	message: string;
	data: Blog[];
}

export const searchBlogsByTitle = async (
	title: string,
	page = 1,
	limit = 6,
): Promise<GetAllBlogsResponse> => {
	const response = await api.get("/blogs/search/title", {
		params: { title, page, limit },
	});
	return response.data;
};

export interface CreateBlogPayload {
	title: string;
	content: string;
	image: string;
	category:
		| "Architecture"
		| "Interior Design"
		| "Market Trends"
		| "Luxury Lifestyle";
	metaTitle: string;
	metaDescription: string;
	status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
}

export const createBlog = async (payload: CreateBlogPayload | FormData) => {
	const { data } = await api.post("/blogs/create", payload, {
		headers:
			payload instanceof FormData
				? { "Content-Type": "multipart/form-data" }
				: undefined,
	});

	return data;
};

export type UpdateBlogPayload = {
	title?: string;
	content?: string;
	image?: string | File;
	metaTitle?: string;
	metaDescription?: string;
	status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
};

export const updateBlog = async (id: string, payload: UpdateBlogPayload) => {
	const hasFile = payload.image instanceof File;

	if (hasFile) {
		const formData = new FormData();

		Object.entries(payload).forEach(([key, value]) => {
			if (value !== undefined && value !== null) {
				formData.append(key, value);
			}
		});

		const { data } = await api.put(`/blogs/${id}`, formData, {
			headers: { "Content-Type": "multipart/form-data" },
		});

		return data;
	}

	const { data } = await api.put(`/blogs/${id}`, payload);
	return data;
};

export const deleteBlog = async (id: string) => {
	const { data } = await api.delete(`/blogs/${id}`);
	return data;
};
