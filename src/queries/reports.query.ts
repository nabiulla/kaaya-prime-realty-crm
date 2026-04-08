import {
	createReport,
	deleteReport,
	getReports,
	searchReports,
	updateReport,
} from "@/api/reports.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useReports = (page: number, limit: number) => {
	return useQuery({
		queryKey: ["reports", page, limit],
		queryFn: () => getReports(page, limit),
		placeholderData: (prev) => prev,
	});
};

export const useSearchReports = (
	title: string,
	page: number,
	limit: number,
) => {
	return useQuery({
		queryKey: ["reports-search", title, page, limit],
		queryFn: () => searchReports(title, page, limit),
		enabled: !!title,
		placeholderData: (prev) => prev,
	});
};

export const useDeleteReport = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: string) => deleteReport(id),

		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["reports"] });
			queryClient.invalidateQueries({ queryKey: ["reports-search"] });
		},
	});
};

export const useCreateReport = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (payload: FormData) => createReport(payload),

		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["reports"] });
			queryClient.invalidateQueries({ queryKey: ["reports-search"] });
		},
	});
};

export const useUpdateReport = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id, payload }: { id: string; payload: FormData }) =>
			updateReport(id, payload),

		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["reports"] });
			queryClient.invalidateQueries({ queryKey: ["reports-search"] });
		},
	});
};
