import axios from "axios";
import { emitSessionExpired } from "./sessionEvents";

export const api = axios.create({
	baseURL: process.env.NEXT_PUBLIC_API_URL,
	withCredentials: true,
});

const TOKEN_KEY = "kp-crm-token";

// Request interceptor
api.interceptors.request.use((config) => {
	const token = localStorage.getItem(TOKEN_KEY);

	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}

	return config;
});

// Response interceptor
api.interceptors.response.use(
	(response) => response,
	(error) => {
		if (error.response?.status === 401) {
			localStorage.removeItem(TOKEN_KEY);

			if (typeof window !== "undefined") {
				const isLoginPage = window.location.pathname === "/login";

				if (!isLoginPage) {
					emitSessionExpired();

					setTimeout(() => {
						window.location.replace("/login");
					}, 2000);
				}
			}
		}

		return Promise.reject(error);
	},
);
