import { api } from "@/lib/api";

export interface Area {
	_id: string;
	name: string;
	slug: string;
	description: string;
	image: string;
	opportunities: string[];
	metaTitle: string;
	metaDescription: string;
	createdAt: string;
	updatedAt: string;
}

export interface Pagination {
	page: number;
	limit: number;
	total: number;
	totalPages: number;
}

export interface GetAllAreasResponse {
	success: boolean;
	message: string;
	data: Area[];
	pagination: Pagination;
}

export const getAllAreas = async (
	page: number,
	limit: number,
): Promise<GetAllAreasResponse> => {
	const response = await api.get("/areas/get-all", {
		params: { page, limit },
	});
	return response.data;
};

export interface CreateAreaPayload {
	name: string;
	description: string;
	opportunities: string[];
	imageFile: File;
	metaTitle?: string;
	metaDescription?: string;
}

// --- Response type ---
export interface CreateAreaResponse {
	success: boolean;
	message: string;
	data: Area;
}

// --- API function ---
export const createArea = async (
	payload: CreateAreaPayload & { image: File },
): Promise<CreateAreaResponse> => {
	const formData = new FormData();
	formData.append("name", payload.name);
	formData.append("description", payload.description);
	formData.append("image", payload.imageFile);
	formData.append("metaTitle", payload.metaTitle || "");
	formData.append("metaDescription", payload.metaDescription || "");

	const response = await api.post("/areas/create", formData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});
	return response.data;
};

export interface UpdateAreaPayload {
	name?: string;
	description?: string;
	opportunities?: string[];
	imageFile?: File;
	metaTitle?: string;
	metaDescription?: string;
}

export interface UpdateAreaResponse {
	success: boolean;
	message: string;
	data: Area;
}

export const updateArea = async (
	id: string,
	payload: UpdateAreaPayload,
): Promise<UpdateAreaResponse> => {
	const formData = new FormData();

	if (payload.name) formData.append("name", payload.name);
	if (payload.description)
		formData.append("description", payload.description);
	if (payload.imageFile) formData.append("image", payload.imageFile);
	if (payload.metaTitle) formData.append("metaTitle", payload.metaTitle);
	if (payload.metaDescription)
		formData.append("metaDescription", payload.metaDescription);

	const response = await api.put(`/areas/${id}`, formData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});
	return response.data;
};

export interface DeleteAreaResponse {
	success: boolean;
	message: string;
	data?: null;
}

export const deleteArea = async (id: string): Promise<DeleteAreaResponse> => {
	const response = await api.delete(`/areas/${id}`);
	return response.data;
};

// --- Response type ---
export interface SearchAreasResponse {
	success: boolean;
	message: string;
	data: Area[];
	pagination: Pagination;
}

// --- API function ---
export const searchAreasByName = async (
	name: string,
	page: number,
	limit: number,
): Promise<SearchAreasResponse> => {
	const response = await api.get(`/areas/search/name`, {
		params: { name, page, limit },
	});
	return response.data;
};
