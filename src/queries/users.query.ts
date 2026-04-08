"use client";

import { toast } from "sonner";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	createUser,
	deleteUser,
	getUsers,
	searchUsersByName,
	updateUser,
	UpdateUserPayload,
} from "@/api/users.api";

/* -------------------------------------------------------------------------- */
/* GET USERS                                                                  */
/* -------------------------------------------------------------------------- */

export const useUsers = (page: number, limit: number) =>
	useQuery({
		queryKey: ["users", page, limit],
		queryFn: () => getUsers(page, limit),
		placeholderData: (prev) => prev,
	});

/* -------------------------------------------------------------------------- */
/* SEARCH USERS                                                               */
/* -------------------------------------------------------------------------- */

export const useSearchUsers = (name: string, page: number, limit: number) =>
	useQuery({
		queryKey: ["users-search", name, page, limit],
		queryFn: () => searchUsersByName(name, page, limit),
		enabled: !!name,
		staleTime: 1000 * 30,
		placeholderData: (prev) => prev,
	});

/* -------------------------------------------------------------------------- */
/* DELETE USER                                                                */
/* -------------------------------------------------------------------------- */

export const useDeleteUser = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: string) => deleteUser(id),
		onSuccess: (res) => {
			queryClient.invalidateQueries({ queryKey: ["users"] });

			toast.success(res.message || "User deleted successfully");
		},
		onError: () => {
			toast.error("Failed to delete user");
		},
	});
};

/* -------------------------------------------------------------------------- */
/* CREATE USER                                                                */
/* -------------------------------------------------------------------------- */

export const useCreateUser = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createUser,
		onSuccess: (res) => {
			queryClient.invalidateQueries({ queryKey: ["users"] });

			toast.success(res.message || "User created successfully");
		},
		onError: () => {
			toast.error("Failed to create user");
		},
	});
};

/* -------------------------------------------------------------------------- */
/* UPDATE USER                                                                */
/* -------------------------------------------------------------------------- */

export const useUpdateUser = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({
			id,
			payload,
		}: {
			id: string;
			payload: UpdateUserPayload;
		}) => updateUser(id, payload),

		onSuccess: (res) => {
			queryClient.invalidateQueries({ queryKey: ["users"] });
			toast.success(res.message || "User updated successfully");
		},

		onError: () => {
			toast.error("Failed to update user");
		},
	});
};
