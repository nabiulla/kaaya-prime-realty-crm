import { api } from "@/lib/api";

export interface PropertySpec {
	label: string;
	value: string;
}

export interface Property {
	id: string;
	title: string;
	slug: string;
	price: string;
	status: "For Rent" | "For Buy";
	type: "Apartment" | "House" | "Condo" | "Villa" | "Townhouse";
	location: string;
	description: string;
	imageUrl: string;
	images: string[];
	specs: PropertySpec[];
	amenities: string[];
	floorPlanUrl?: string;
	videoUrl?: string;
}

export interface PropertyFilters {
	options: {
		status: string[];
		location: string[];
		price: string[];
		type: string[];
		bedrooms: string[];
		mobileQuickTypes: string[];
	};
	active: {
		status: string;
		type: string;
		location: string;
		price: string;
		bedrooms: string;
		search: string;
	};
}

export interface PropertyPagination {
	total: number;
	page: number;
	limit: number;
	totalPages: number;
	hasNext: boolean;
	hasPrev: boolean;
}

export interface GetPropertiesResponse {
	success: boolean;
	data: Property[];
	filters: PropertyFilters;
	pagination: PropertyPagination;
}

export interface CreatePropertyResponse {
	success: boolean;
	data: Property;
}

export const getProperties = async () => {
	const { data } = await api.get<GetPropertiesResponse>("/property");
	return data;
};

export const createProperty = async (payload: FormData) => {
	const { data } = await api.post<CreatePropertyResponse>(
		"/property",
		payload,
		{
			headers: {
				"Content-Type": "multipart/form-data",
			},
		},
	);

	return data;
};
