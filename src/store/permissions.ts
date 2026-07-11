import { Role } from "./authStore";

export const ROLE_PERMISSIONS: Record<Role, string[]> = {
	admin: [
		"/dashboard",
		"/leads",
		"/blog",
		"/reports",
		"/opportunities",
		"/areas",
		"/landing-pages",
		"/landing",
		"/settings",
		"/users",
		"/properties",
		"/careers",
	],

	editor: [
		"/dashboard",
		"/blog",
		"/landing-pages",
		"/landing",
		"/properties",
	],

	manager: ["/dashboard", "/leads", "/properties", "/reports", "/careers"],
};
