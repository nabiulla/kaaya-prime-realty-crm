import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
	createLanding,
	deleteLanding,
	getLandingPageById,
	getLandingPages,
	updateLanding,
} from "@/api/landing.api";

/* -------------------------------------------------------------------------- */
/* GET ALL                                                                    */
/* -------------------------------------------------------------------------- */

export const useLandingPages = () => {
	return useQuery({
		queryKey: ["landing"],
		queryFn: getLandingPages,
	});
};

/* -------------------------------------------------------------------------- */
/* GET BY ID                                                                  */
/* -------------------------------------------------------------------------- */

export const useLandingPage = (id: string) => {
	return useQuery({
		queryKey: ["landing", id],
		queryFn: () => getLandingPageById(id),
		enabled: !!id,
	});
};

/* -------------------------------------------------------------------------- */
/* CREATE                                                                     */
/* -------------------------------------------------------------------------- */

export const useCreateLanding = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createLanding,

		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["landing"],
			});
		},
	});
};

/* -------------------------------------------------------------------------- */
/* UPDATE                                                                     */
/* -------------------------------------------------------------------------- */

export const useUpdateLanding = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: updateLanding,

		onSuccess: (_, variables) => {
			queryClient.invalidateQueries({
				queryKey: ["landing"],
			});

			queryClient.invalidateQueries({
				queryKey: ["landing", variables.id],
			});
		},
	});
};

/* -------------------------------------------------------------------------- */
/* DELETE                                                                     */
/* -------------------------------------------------------------------------- */

export const useDeleteLanding = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteLanding,

		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["landing"],
			});
		},
	});
};
