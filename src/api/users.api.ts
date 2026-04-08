import { api } from "@/lib/api";

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export type Role = "admin" | "editor" | "manager";

export interface User {
	_id: string;
	username: string;
	email: string;
	role: Role;
	createdAt: string;
	updatedAt: string;
}

export interface Pagination {
	page: number;
	limit: number;
	total: number;
	totalPages: number;
}

/* -------------------------------------------------------------------------- */
/* GET USERS                                                                  */
/* -------------------------------------------------------------------------- */

export interface GetUsersResponse {
	success: boolean;
	message: string;
	data: User[];
	pagination: Pagination;
}

export const getUsers = async (
	page = 1,
	limit = 10,
): Promise<GetUsersResponse> => {
	const { data } = await api.get<GetUsersResponse>(
		`/users/get-all?page=${page}&limit=${limit}`,
	);

	return data;
};

/* -------------------------------------------------------------------------- */
/* SEARCH USERS BY NAME                                                       */
/* -------------------------------------------------------------------------- */

export interface SearchUsersResponse {
	success: boolean;
	message: string;
	data: User[];
	pagination: Pagination;
}

export const searchUsersByName = async (
	name: string,
	page = 1,
	limit = 10,
): Promise<SearchUsersResponse> => {
	const { data } = await api.get<SearchUsersResponse>(
		`/users/search/name?name=${encodeURIComponent(name)}&page=${page}&limit=${limit}`,
	);
	return data;
};

/* -------------------------------------------------------------------------- */
/* DELETE USER                                                                */
/* -------------------------------------------------------------------------- */

export interface DeleteUserResponse {
	success: boolean;
	message: string;
	data: {
		deletedId: string;
	};
}

export const deleteUser = async (id: string): Promise<DeleteUserResponse> => {
	const { data } = await api.delete<DeleteUserResponse>(`/users/${id}`);
	return data;
};

/* -------------------------------------------------------------------------- */
/* CREATE USER                                                                */
/* -------------------------------------------------------------------------- */

export interface CreateUserPayload {
	username: string;
	email: string;
	password: string;
	role?: "admin" | "editor" | "manager";
}

export interface CreateUserResponse {
	success: boolean;
	message: string;
	data: {
		_id: string;
		username: string;
		email: string;
		role: string;
	};
}

export const createUser = async (
	payload: CreateUserPayload,
): Promise<CreateUserResponse> => {
	const { data } = await api.post<CreateUserResponse>(
		"/users/create",
		payload,
	);

	return data;
};

/* -------------------------------------------------------------------------- */
/* UPDATE USER                                                                */
/* -------------------------------------------------------------------------- */

export interface UpdateUserPayload {
	username?: string;
	email?: string;
	password?: string;
	role?: "admin" | "editor" | "manager";
}

export interface UpdateUserResponse {
	success: boolean;
	message: string;
	data: {
		_id: string;
		username: string;
		email: string;
		role: string;
	};
}

export const updateUser = async (
	id: string,
	payload: UpdateUserPayload,
): Promise<UpdateUserResponse> => {
	const { data } = await api.put<UpdateUserResponse>(`/users/${id}`, payload);

	return data;
};
