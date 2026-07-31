"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
	getLeads,
	deleteLead,
	searchLeadsByName,
	getLeadsByDate,
} from "@/api/leads.api";

/* -------------------------------------------------------------------------- */
/* GET LEADS                                                                  */
/* -------------------------------------------------------------------------- */

export const useLeads = (page: number, limit: number) =>
	useQuery({
		queryKey: ["leads", page, limit],
		queryFn: () => getLeads(page, limit),
		placeholderData: (prev) => prev,
	});

/* -------------------------------------------------------------------------- */
/* DELETE LEAD                                                                */
/* -------------------------------------------------------------------------- */

export const useDeleteLead = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: string) => deleteLead(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["leads"] });
		},
	});
};

/* -------------------------------------------------------------------------- */
/* SEARCH LEADS                                                               */
/* -------------------------------------------------------------------------- */

export const useSearchLeads = (name: string, page: number, limit: number) =>
	useQuery({
		queryKey: ["leads-search", name, page, limit],
		queryFn: () => searchLeadsByName(name, page, limit),
		enabled: !!name,
		placeholderData: (prev) => prev,
	});

/* -------------------------------------------------------------------------- */
/* GET LEADS BY DATE                                                          */
/* -------------------------------------------------------------------------- */

export const useLeadsByDate = () =>
	useMutation({
		mutationFn: ({
			startDate,
			endDate,
		}: {
			startDate?: string;
			endDate?: string;
		}) => getLeadsByDate(startDate, endDate),
	});
