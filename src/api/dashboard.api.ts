import { api } from "@/lib/api";

export interface DashboardLead {
	_id: string;
	name: string;
	email: string;
	phone: string;
	message: string;
	source: string;
	page: string;
	createdAt: string;
	updatedAt: string;
	__v?: number;
}

export interface DashboardData {
	totalUsers: number;
	totalBlogs: number;
	publishedBlogs: number;
	draftBlogs: number;
	totalProperties: number;
	totalReports: number;
	publishedReports: number;
	totalLandingPages: number;
	publishedLandingPages: number;
	totalLeads: number;
	todayLeads: number;
	monthlyLeads: number;
	leads: DashboardLead[];
}

export const getDashboardData = async (): Promise<DashboardData> => {
	const { data } = await api.get("/dashboard");
	return data.data;
};
