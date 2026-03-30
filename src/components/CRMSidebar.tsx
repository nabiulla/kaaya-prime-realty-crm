"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { ROLE_PERMISSIONS } from "@/store/permissions";
import { CRM_MENU_ITEMS } from "@/store/menuItems";
import { ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function CRMSidebar({
	isOpen,
	setIsOpen,
}: {
	isOpen: boolean;
	setIsOpen: (v: boolean) => void;
}) {
	const pathname = usePathname();
	const user = useAuthStore((s) => s.user);

	const allowedRoutes = user ? ROLE_PERMISSIONS[user.role] : [];
	const filteredMenu = CRM_MENU_ITEMS.filter((item) =>
		allowedRoutes.includes(item.href),
	);

	return (
		<motion.aside
			initial={false}
			animate={{ width: isOpen ? 256 : 80 }}
			transition={{ type: "spring", stiffness: 300, damping: 30 }}
			className="border-r border-[#DBD6AC]/10 flex flex-col relative bg-[#2F4F4D] z-40 h-screen overflow-hidden"
		>
			{/* Logo Section */}
			<Link href="/" className="block">
				<div
					className={`h-20 flex items-center mb-4 gap-3 shrink-0 cursor-pointer border-b border-[#DBD6AC]/5 ${isOpen ? "px-6" : "justify-center"}`}
				>
					<div className="relative w-12 h-12 shrink-0">
						<Image
							src="/logo.png"
							alt="Logo"
							fill
							className="object-contain"
							priority
						/>
					</div>

					<AnimatePresence>
						{isOpen && (
							<motion.div
								initial={{ opacity: 0, x: -10 }}
								animate={{ opacity: 1, x: 0 }}
								exit={{ opacity: 0, x: -10 }}
								className="flex flex-col whitespace-nowrap"
							>
								<span className="font-cormorant font-bold text-lg leading-none tracking-tight text-[#DBD6AC]">
									KAAYA PRIME
								</span>
								<span className="text-[10px] uppercase tracking-[0.3em] text-[#DBD6AC]/50 mt-1">
									REALTY
								</span>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</Link>

			{/* Navigation Section */}
			<nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar pb-4">
				{filteredMenu.map((item) => {
					const isActive = pathname === item.href;

					return (
						<Link
							key={item.name}
							href={item.href}
							className={`flex items-center gap-4 py-3 rounded-lg transition-colors group ${
								isOpen ? "px-3" : "justify-center"
							} ${
								isActive
									? "bg-[#DBD6AC] text-[#2F4F4D]"
									: "hover:bg-[#DBD6AC]/5 text-[#DBD6AC]/70"
							}`}
						>
							<item.icon
								size={22}
								className={`shrink-0 transition-colors ${
									isActive
										? "text-[#2F4F4D]"
										: "group-hover:text-[#DBD6AC]"
								}`}
							/>

							<AnimatePresence mode="wait">
								{isOpen && (
									<motion.span
										initial={{ opacity: 0, width: 0 }}
										animate={{ opacity: 1, width: "auto" }}
										exit={{ opacity: 0, width: 0 }}
										className={`text-sm tracking-wide truncate whitespace-nowrap ${
											isActive
												? "font-semibold"
												: "font-light"
										}`}
									>
										{item.name}
									</motion.span>
								)}
							</AnimatePresence>
						</Link>
					);
				})}
			</nav>

			{/* Collapse Toggle */}
			<button
				onClick={(e) => {
					e.preventDefault();
					setIsOpen(!isOpen);
				}}
				className="absolute -right-3 top-5 bg-[#DBD6AC] text-[#2F4F4D] rounded-full p-1 border-4 border-[#2F4F4D] hover:scale-110 transition-transform z-50 cursor-pointer"
			>
				<motion.div
					animate={{ rotate: isOpen ? 0 : 180 }}
					transition={{ duration: 0.3 }}
				>
					<ChevronLeft size={14} />
				</motion.div>
			</button>
		</motion.aside>
	);
}
