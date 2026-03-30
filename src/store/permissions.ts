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
	],

	editor: ["/dashboard", "/blog", "/landing-pages"],

	manager: ["/dashboard", "/leads", "/opportunities", "/reports"],
};
