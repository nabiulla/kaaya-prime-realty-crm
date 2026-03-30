"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
	usePathname, 
	// useRouter 
} from "next/navigation";
import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { CRM_MENU_ITEMS } from "@/store/menuItems";
import { 
	ChevronLeft, 
	// LogOut 
} from "lucide-react";
import { ROLE_PERMISSIONS } from "@/store/permissions";

export function CRMMobileSidebar({
	isOpen,
	setIsOpen,
}: {
	isOpen: boolean;
	setIsOpen: (v: boolean) => void;
}) {
	const pathname = usePathname();

	// const router = useRouter();
	// const logout = useAuthStore((s) => s.logout);
	const user = useAuthStore((s) => s.user);

	const allowedRoutes = user ? ROLE_PERMISSIONS[user.role] : [];

	const filteredMenu = CRM_MENU_ITEMS.filter((item) =>
		allowedRoutes.includes(item.href),
	);

	// Close sidebar when route changes
	useEffect(() => {
		setIsOpen(false);
	}, [pathname, setIsOpen]);

	return (
		<AnimatePresence>
			{isOpen && (
				<>
					{/* Backdrop */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={() => setIsOpen(false)}
						className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] lg:hidden"
					/>

					{/* Sidebar Panel */}
					<motion.aside
						initial={{ x: "-100%" }}
						animate={{ x: 0 }}
						exit={{ x: "-100%" }}
						transition={{
							type: "spring",
							damping: 25,
							stiffness: 200,
						}}
						className="fixed inset-y-0 left-0 w-[280px] bg-[#2F4F4D] border-r border-[#DBD6AC]/10 z-[101] flex flex-col lg:hidden"
					>
						{/* Header Section with Close Button */}
						<div className="h-20 flex items-center justify-between px-6 mb-4 shrink-0 border-b border-[#DBD6AC]/5">
							<Link href="/" className="flex items-center gap-3">
								<div className="relative w-10 h-10 shrink-0">
									<Image
										src="/logo.png"
										alt="Logo"
										fill
										className="object-contain"
										priority
									/>
								</div>
								<div className="flex flex-col">
									<span className="font-cormorant font-bold text-base leading-none tracking-tight text-[#DBD6AC]">
										KAAYA PRIME
									</span>
									<span className="text-[8px] uppercase tracking-[0.3em] text-[#DBD6AC]/50 mt-1">
										REALTY
									</span>
								</div>
							</Link>

							{/* Close Trigger */}
							<button
								onClick={() => setIsOpen(false)}
								className="p-2 -mr-2 rounded-full hover:bg-[#DBD6AC]/10 text-[#DBD6AC]/70 hover:text-[#DBD6AC] transition-colors cursor-pointer"
								aria-label="Close Sidebar"
							>
								<ChevronLeft size={20} />
							</button>
						</div>

						{/* Navigation */}
						<nav className="flex-1 overflow-y-auto py-2 px-4 space-y-1 custom-scrollbar">
							{filteredMenu.map((item) => {
								const isActive = pathname === item.href;
								return (
									<Link
										key={item.name}
										href={item.href}
										className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
											isActive
												? "bg-[#DBD6AC] text-[#2F4F4D]"
												: "hover:bg-[#DBD6AC]/5 text-[#DBD6AC]/70"
										}`}
									>
										<item.icon size={22} />
										<span className="font-medium tracking-wide">
											{item.name}
										</span>
									</Link>
								);
							})}
						</nav>

						{/* Logout */}
						{/* <div className="p-4 border-t border-[#DBD6AC]/10">
							<button
								onClick={() => {
									logout();
									router.replace("/login");
								}}
								className={`flex items-center gap-4 py-3 w-full rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-all group cursor-pointer ${
									isOpen ? "px-3" : "justify-center"
								}`}
							>
								<LogOut size={22} className="shrink-0" />
								{isOpen && (
									<span className="text-sm">Sign Out</span>
								)}
							</button>
						</div> */}
					</motion.aside>
				</>
			)}
		</AnimatePresence>
	);
}
