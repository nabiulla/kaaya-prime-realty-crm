"use client";

import { toast } from "sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
	Area,
	createOpportunity,
	deleteOpportunity,
	getAreas,
	getOpportunities,
	searchOpportunitiesByTitle,
	updateOpportunity,
} from "@/api/opportunities.api";

/* -------------------------------------------------------------------------- */
/* GET OPPORTUNITIES                                                          */
/* -------------------------------------------------------------------------- */

export const useOpportunities = (page: number, limit: number) =>
	useQuery({
		queryKey: ["opportunities", page, limit],
		queryFn: () => getOpportunities(page, limit),
		placeholderData: (prev) => prev,
	});

/* -------------------------------------------------------------------------- */
/* GET AREAS                                                          */
/* -------------------------------------------------------------------------- */

export const useOpportunityAreas = () => {
	return useQuery<Area[]>({
		queryKey: ["opportunity-areas"],
		queryFn: getAreas,
	});
};

/* -------------------------------------------------------------------------- */
/* CREATE OPPORTUNITY                                                    */
/* -------------------------------------------------------------------------- */

export const useCreateOpportunity = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createOpportunity,
		onSuccess: (res) => {
			toast.success(res.message || "Opportunity created successfully");
			queryClient.invalidateQueries({ queryKey: ["opportunities"] });
		},
		onError: () => {
			toast.error("Failed to create opportunity");
		},
	});
};

/* -------------------------------------------------------------------------- */
/* UPDATE OPPORTUNITY                                                    */
/* -------------------------------------------------------------------------- */

export const useUpdateOpportunity = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: updateOpportunity,
		onSuccess: (res) => {
			toast.success(res?.message || "Opportunity updated successfully");
			queryClient.invalidateQueries({ queryKey: ["opportunities"] });
		},
		onError: () => {
			toast.error("Failed to update opportunity");
		},
	});
};

/* -------------------------------------------------------------------------- */
/* DELETE OPPORTUNITY                                                    */
/* -------------------------------------------------------------------------- */

export const useDeleteOpportunity = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteOpportunity,
		onSuccess: (res) => {
			toast.success(res?.message || "Opportunity deleted successfully");
			queryClient.invalidateQueries({ queryKey: ["opportunities"] });
		},
		onError: () => {
			toast.error("Failed to delete opportunity");
		},
	});
};

/* -------------------------------------------------------------------------- */
/* SEARCH OPPORTUNITY                                                    */
/* -------------------------------------------------------------------------- */

export const useSearchOpportunities = (
	title: string,
	page: number,
	limit: number,
) =>
	useQuery({
		queryKey: ["opportunities", "search", title, page, limit],
		queryFn: () => searchOpportunitiesByTitle(title, page, limit),
		enabled: title.trim().length > 0,
		placeholderData: (prev) => prev,
	});
