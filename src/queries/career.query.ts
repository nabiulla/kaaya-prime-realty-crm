"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getCareers, deleteCareer } from "@/api/career.api";

/* -------------------------------------------------------------------------- */
/* Get                                                                         */
/* -------------------------------------------------------------------------- */

export const useCareers = (page = 1, limit = 10) => {
	return useQuery({
		queryKey: ["careers", page, limit],
		queryFn: () => getCareers(page, limit),
	});
};

/* -------------------------------------------------------------------------- */
/* Delete                                                                      */
/* -------------------------------------------------------------------------- */

export const useDeleteCareer = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: string) => deleteCareer(id),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["careers"],
			});
		},
	});
};
