import {
	LayoutDashboard,
	FileText,
	BarChart3,
	Building2,
	MapPin,
	Target,
	// Settings,
	Mail,
	Users,
	Home,
	Briefcase,
} from "lucide-react";

export const CRM_MENU_ITEMS = [
	{ name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
	{ name: "Leads", icon: Mail, href: "/leads" },
	// { name: "Opportunities", icon: Building2, href: "/opportunities" },
	{ name: "Properties", icon: Home, href: "/properties" },
	// { name: "Areas", icon: MapPin, href: "/areas" },
	{ name: "Blog", icon: FileText, href: "/blog" },
	{ name: "Reports", icon: BarChart3, href: "/reports" },
	// { name: "Landing Pages", icon: Target, href: "/landing-pages" },
	{ name: "Landing Pages", icon: Target, href: "/landing" },
	{ name: "Careers", icon: Briefcase, href: "/careers" },
	{ name: "Users", icon: Users, href: "/users" },
	// { name: "Settings", icon: Settings, href: "/settings" },
];
