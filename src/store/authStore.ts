import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Role = "admin" | "editor" | "manager";

export type User = {
	id: string;
	name: string;
	email: string;
	password: string;
	role: Role;
};

const users: User[] = [
	{
		id: "1",
		name: "Admin User",
		email: "admin@kaayaprime.com",
		password: "admin@123",
		role: "admin",
	},
	{
		id: "2",
		name: "Editor User",
		email: "editor@kaayaprime.com",
		password: "editor@123",
		role: "editor",
	},
	{
		id: "3",
		name: "Manager User",
		email: "manager@kaayaprime.com",
		password: "manager@123",
		role: "manager",
	},
];

type AuthStore = {
	user: User | null;
	isAuthenticated: boolean;
	hasHydrated: boolean;
	login: (email: string, password: string) => Promise<boolean>;
	logout: () => void;
	setHasHydrated: (state: boolean) => void;
};

export const useAuthStore = create<AuthStore>()(
	persist(
		(set) => ({
			user: null,
			isAuthenticated: false,
			hasHydrated: false,

			setHasHydrated: (state) => set({ hasHydrated: state }),

			login: async (email, password) => {
				const foundUser = users.find(
					(u) => u.email === email && u.password === password,
				);

				if (foundUser) {
					set({
						user: foundUser,
						isAuthenticated: true,
					});
					return true;
				}

				return false;
			},

			logout: () =>
				set({
					user: null,
					isAuthenticated: false,
				}),
		}),
		{
			name: "kaaya-prime-crm-auth",
			onRehydrateStorage: () => (state) => {
				state?.setHasHydrated(true);
			},
		},
	),
);
