import {
	LayoutDashboard,
	FileText,
	BarChart3,
	Building2,
	MapPin,
	Target,
	Settings,
	ShieldCheck,
	Mail,
} from "lucide-react";

export const CRM_MENU_ITEMS = [
	{ name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
	{ name: "Leads", icon: Mail, href: "/leads" },
	{ name: "Opportunities", icon: Building2, href: "/opportunities" },
	{ name: "Areas", icon: MapPin, href: "/areas" },
	{ name: "Blog", icon: FileText, href: "/blog" },
	{ name: "Reports", icon: BarChart3, href: "/reports" },
	{ name: "Landing Pages", icon: Target, href: "/landing-pages" },
	{ name: "Settings", icon: Settings, href: "/settings" },
	{ name: "Users / Roles", icon: ShieldCheck, href: "/users" },
];
