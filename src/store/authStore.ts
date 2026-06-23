import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
	login as loginApi,
	logout as logoutApi,
	getProfile,
} from "@/api/auth.api";
import { jwtDecode } from "jwt-decode";
import { emitSessionExpired } from "@/lib/sessionEvents";

interface JwtPayload {
	exp: number;
	iat: number;
	userId: string;
	role: string;
	email: string;
}

export type Role = "admin" | "editor" | "manager";

export type User = {
	_id: string;
	username: string;
	email: string;
	role: Role;
	createdAt: string;
	updatedAt: string;
};

type AuthStore = {
	user: User | null;
	isAuthenticated: boolean;
	hasHydrated: boolean;
	login: (email: string, password: string) => Promise<boolean>;
	logout: () => Promise<void>;
	fetchProfile: () => Promise<void>;
	setHasHydrated: (state: boolean) => void;
	hydrateFromToken: () => void;
};

const TOKEN_KEY = "kp-crm-token";

let logoutTimeout: NodeJS.Timeout | null = null;

function scheduleLogout(exp: number, logoutFn: () => void) {
	const now = Date.now() / 1000;
	const expiresInMs = (exp - now) * 1000;
	if (logoutTimeout) clearTimeout(logoutTimeout);
	logoutTimeout = setTimeout(() => {
		logoutTimeout = null;
		emitSessionExpired();
		logoutFn();
	}, expiresInMs);
}

export const useAuthStore = create<AuthStore>()(
	persist(
		(set, get) => ({
			user: null,
			isAuthenticated: false,
			hasHydrated: false,

			setHasHydrated: (state) => set({ hasHydrated: state }),

			login: async (email, password) => {
				try {
					const res = await loginApi({ email, password });

					if (res?.data?.user && res?.data?.token) {
						localStorage.setItem(TOKEN_KEY, res.data.token);

						const decoded: JwtPayload = jwtDecode(res.data.token);
						scheduleLogout(decoded.exp, get().logout);

						set({
							user: {
								_id: res.data.user._id,
								username: res.data.user.username,
								email: res.data.user.email,
								role: res.data.user.role as Role,
								createdAt: "",
								updatedAt: "",
							},
							isAuthenticated: true,
						});

						await get().fetchProfile();

						return true;
					}

					return false;
				} catch (error) {
					console.error("Login error:", error);
					return false;
				}
			},

			fetchProfile: async () => {
				try {
					const res = await getProfile();
					if (res?.data) {
						set({
							user: {
								_id: res.data._id,
								username: res.data.username,
								email: res.data.email,
								role: res.data.role,
								createdAt: res.data.createdAt,
								updatedAt: res.data.updatedAt,
							},
						});
					}
				} catch (error) {
					console.error("Failed to fetch profile:", error);
				}
			},

			hydrateFromToken: () => {
				const token = localStorage.getItem(TOKEN_KEY);

				if (!token) {
					localStorage.removeItem("kaaya-prime-crm-auth");

					set({
						user: null,
						isAuthenticated: false,
					});

					return;
				}

				try {
					const decoded: JwtPayload = jwtDecode(token);
					const now = Date.now() / 1000;

					if (decoded.exp > now) {
						scheduleLogout(decoded.exp, get().logout);
						set({ isAuthenticated: true });
						get().fetchProfile();
					} else {
						localStorage.removeItem(TOKEN_KEY);
						localStorage.removeItem("kaaya-prime-crm-auth");

						set({
							user: null,
							isAuthenticated: false,
						});
					}
				} catch (error) {
					console.error("Invalid token:", error);
					localStorage.removeItem(TOKEN_KEY);
					localStorage.removeItem("kaaya-prime-crm-auth");
					set({ user: null, isAuthenticated: false });
				}
			},

			logout: async () => {
				try {
					await logoutApi();
				} catch (error) {
					console.error("Logout API error:", error);
				} finally {
					if (logoutTimeout) {
						clearTimeout(logoutTimeout);
						logoutTimeout = null;
					}
					localStorage.removeItem(TOKEN_KEY);
					set({ user: null, isAuthenticated: false });
				}
			},
		}),
		{
			name: "kaaya-prime-crm-auth",
			onRehydrateStorage: () => (state) => {
				state?.hydrateFromToken();
				state?.setHasHydrated(true);
			},
		},
	),
);
