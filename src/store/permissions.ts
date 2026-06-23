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
		"/settings",
		"/users",
		"/properties",
	],

	editor: ["/dashboard", "/blog", "/landing-pages", "/properties"],

	manager: ["/dashboard", "/leads", "/opportunities", "/reports"],
};
