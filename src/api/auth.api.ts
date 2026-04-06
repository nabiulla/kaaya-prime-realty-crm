import { api } from "@/lib/api";

export interface LoginPayload {
	email: string;
	password: string;
}

export interface LoginResponse {
	success: boolean;
	message: string;
	data: {
		user: {
			_id: string;
			username: string;
			email: string;
			role: string;
		};
		token: string;
	};
}

const TOKEN_KEY = "kp-crm-token";

export const login = async (payload: LoginPayload) => {
	const { data } = await api.post<LoginResponse>("/auth/login", payload);

	if (data?.data?.token) {
		localStorage.setItem(TOKEN_KEY, data.data.token);
	}

	return data;
};

export const logout = async () => {
	const { data } = await api.post("/auth/logout");
	return data;
};

export interface ForgotPasswordPayload {
	email: string;
}

export interface ForgotPasswordResponse {
	success: boolean;
	message: string;
	data?: {
		message?: string;
		otp?: string;
	};
}

export const forgotPassword = async (payload: ForgotPasswordPayload) => {
	const { data } = await api.post<ForgotPasswordResponse>(
		"/auth/forgot-password",
		payload,
	);

	return data;
};

export interface ResetPasswordPayload {
	email: string;
	otp: string;
	password: string;
}

export interface ResetPasswordResponse {
	success: boolean;
	message: string;
}

export const resetPassword = async (payload: ResetPasswordPayload) => {
	const { data } = await api.post<ResetPasswordResponse>(
		"/auth/reset-password",
		payload,
	);

	return data;
};

export interface ProfileResponse {
	success: boolean;
	message: string;
	data: {
		_id: string;
		username: string;
		email: string;
		role: "admin" | "editor" | "manager";
		createdAt: string;
		updatedAt: string;
	};
}

export const getProfile = async (): Promise<ProfileResponse> => {
	const { data } = await api.get<ProfileResponse>("/auth/profile");
	return data;
};
