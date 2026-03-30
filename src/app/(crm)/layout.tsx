"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { CRMHeader } from "@/components/CRMHeader";
import { CRMSidebar } from "@/components/CRMSidebar";
import { CRMMobileSidebar } from "@/components/CRMMobileSidebar";
import { useAuthStore } from "@/store/authStore";
import { CRMLoader } from "@/components/CRMLoader";
import { ROLE_PERMISSIONS } from "@/store/permissions";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CRMLayout({ children }: { children: React.ReactNode }) {
	const [isSidebarOpen, setIsSidebarOpen] = useState(true);
	const [isMobileOpen, setIsMobileOpen] = useState(false);

	const router = useRouter();
	const pathname = usePathname();

	const user = useAuthStore((s) => s.user);
	const hasHydrated = useAuthStore((s) => s.hasHydrated);

	const allowedRoutes = user ? ROLE_PERMISSIONS[user.role] : [];
	const isAuthorized = user
		? allowedRoutes.some((route) => pathname.startsWith(route))
		: false;

	useEffect(() => {
		if (hasHydrated && !user) {
			router.replace("/login");
		}
	}, [user, hasHydrated, router]);

	if (!hasHydrated || !user) return <CRMLoader />;
	
	return (
		<div className="flex w-full max-w-full bg-[#2F4F4D] text-[#DBD6AC] overflow-hidden">
			<div className="hidden lg:flex">
				<CRMSidebar
					isOpen={isSidebarOpen}
					setIsOpen={setIsSidebarOpen}
				/>
			</div>

			<CRMMobileSidebar
				isOpen={isMobileOpen}
				setIsOpen={setIsMobileOpen}
			/>

			<div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden relative">
				<CRMHeader onMenuClick={() => setIsMobileOpen(true)} />

				<main className="flex-1 overflow-y-auto w-full p-4 custom-scrollbar">
					{isAuthorized ? (
						children
					) : (
						<AccessDeniedView role={user.role} />
					)}
				</main>
			</div>
		</div>
	);
}

function AccessDeniedView({ role }: { role: string }) {
	return (
		<div className="h-full flex flex-col items-center justify-center text-center px-4">
			<div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
				<ShieldAlert size={40} className="text-red-400" />
			</div>
			<h1 className="font-cormorant text-3xl font-bold mb-2 tracking-tight text-[#DBD6AC]">
				Restricted Access
			</h1>
			<p className="text-[#DBD6AC]/60 max-w-md mb-8 text-sm leading-relaxed">
				Your account is registered as an{" "}
				<span className="text-[#DBD6AC] font-semibold uppercase">
					{role}
				</span>
				. You do not have the necessary permissions to view this
				section.
			</p>
			<Link
				href="/dashboard"
				className="flex items-center gap-2 px-6 py-3 bg-[#DBD6AC] text-[#2F4F4D] rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-[#DBD6AC]/90 transition-all"
			>
				<ArrowLeft size={16} />
				Return to Dashboard
			</Link>
		</div>
	);
}
