import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	createLandingPage,
	deleteLandingPage,
	getLandingPages,
	searchLandingPages,
	updateLandingPage,
} from "@/api/landing.api";
import { getAllOpportunities } from "@/api/landing.api";

export const useLandingPages = (page: number, limit: number) => {
	return useQuery({
		queryKey: ["landing-pages", page, limit],
		queryFn: () => getLandingPages(page, limit),
		placeholderData: (prev) => prev,
	});
};

export const useSearchLandingPages = (
	title: string,
	page: number,
	limit: number,
) => {
	return useQuery({
		queryKey: ["landing-pages-search", title, page, limit],
		queryFn: () => searchLandingPages(title, page, limit),
		enabled: !!title,
		placeholderData: (prev) => prev,
	});
};

export const useOpportunityOptions = (enabled = true) =>
	useQuery({
		queryKey: ["opportunities", "all"],
		queryFn: getAllOpportunities,
		enabled,
	});

export const useDeleteLandingPage = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteLandingPage,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["landing-pages"] });
		},
	});
};

export const useCreateLandingPage = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createLandingPage,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["landing-pages"] });
		},
	});
};

export const useUpdateLandingPage = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({
			id,
			data,
		}: {
			id: string;
			data: Parameters<typeof updateLandingPage>[1];
		}) => updateLandingPage(id, data),

		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["landing-pages"] });
		},
	});
};
