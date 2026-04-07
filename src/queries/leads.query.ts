"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getLeads, deleteLead, searchLeadsByName } from "@/api/leads.api";

/* -------------------------------------------------------------------------- */
/* GET LEADS                                                                  */
/* -------------------------------------------------------------------------- */

export const useLeads = (page: number, limit: number) =>
	useQuery({
		queryKey: ["leads", page, limit],
		queryFn: () => getLeads(page, limit),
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

export const useSearchLeads = (name: string) =>
	useQuery({
		queryKey: ["leads-search", name],
		queryFn: () => searchLeadsByName(name),
		enabled: !!name,
	});
