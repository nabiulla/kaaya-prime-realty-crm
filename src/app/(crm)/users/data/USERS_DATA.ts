export type Role = "admin" | "editor" | "manager";

export type User = {
	id: string;
	name: string;
	email: string;
	password: string;
	role: Role;
};

export const USERS_DATA: User[] = [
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
