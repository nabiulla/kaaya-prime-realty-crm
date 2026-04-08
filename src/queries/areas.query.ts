import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	createArea,
	CreateAreaPayload,
	CreateAreaResponse,
	deleteArea,
	DeleteAreaResponse,
	getAllAreas,
	searchAreasByName,
	updateArea,
	UpdateAreaPayload,
	UpdateAreaResponse,
} from "@/api/areas.api";

export const useAreas = (page: number, limit: number) => {
	return useQuery({
		queryKey: ["areas", page, limit],
		queryFn: () => getAllAreas(page, limit),
		placeholderData: (prev) => prev,
	});
};

interface CreateAreaFormData extends CreateAreaPayload {
	imageFile: File;
}

export const useCreateArea = () => {
	const queryClient = useQueryClient();

	return useMutation<CreateAreaResponse, Error, CreateAreaFormData>({
		mutationFn: (payload: CreateAreaFormData) =>
			createArea({
				...payload,
				image: payload.imageFile,
			}),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["areas"] });
		},
	});
};

export const useUpdateArea = () => {
	const queryClient = useQueryClient();

	return useMutation<
		UpdateAreaResponse,
		Error,
		{ id: string; payload: UpdateAreaPayload }
	>({
		mutationFn: ({ id, payload }) => updateArea(id, payload),
		onSuccess: (data) => {
			queryClient.invalidateQueries({ queryKey: ["areas"] });
			queryClient.invalidateQueries({
				queryKey: ["areas", data.data._id],
			});
		},
	});
};

export const useDeleteArea = () => {
	const queryClient = useQueryClient();

	return useMutation<DeleteAreaResponse, Error, string>({
		mutationFn: (id: string) => deleteArea(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["areas"] });
		},
	});
};

export const useSearchAreas = (name: string, page: number, limit: number) => {
	return useQuery({
		queryKey: ["areas", "search", name, page, limit],
		queryFn: () => searchAreasByName(name, page, limit),
		enabled: name.trim().length > 0,
		placeholderData: (prev) => prev,
	});
};
