"use client";

import {
	// Bell,
	Menu,
	LogOut,
	ChevronDown,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";

interface CRMHeaderProps {
	onMenuClick: () => void;
}

export function CRMHeader({ onMenuClick }: CRMHeaderProps) {
	const [isLoggingOut, setIsLoggingOut] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);

	const router = useRouter();
	const logout = useAuthStore((s) => s.logout);
	const user = useAuthStore((s) => s.user);

	const getInitials = (name: string = "User") => {
		return name
			.split(" ")
			.map((n) => n[0])
			.join("")
			.toUpperCase()
			.substring(0, 2);
	};

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setMobileOpen(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () =>
			document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const handleLogout = () => {
		const logoutAction = (async () => {
			setIsLoggingOut(true);
			await logout();
			router.replace("/login");
			setIsLoggingOut(false);
		})();

		toast.promise(logoutAction, {
			loading: "Terminating secure session...",
			success: "Session closed successfully.",
			error: "Failed to logout properly.",
		});
	};

	return (
		<header className="h-20 border-b border-[#DBD6AC]/10 bg-[#2F4F4D]/80 backdrop-blur-xl flex items-center justify-between px-6 md:px-8 sticky top-0 z-60">
			<div className="flex items-center gap-1">
				{/* Mobile Menu Trigger */}
				<button
					onClick={onMenuClick}
					className="lg:hidden p-2 -ml-2 hover:bg-[#DBD6AC]/5 rounded-lg transition-colors text-[#DBD6AC] cursor-pointer"
				>
					<Menu size={24} />
				</button>

				{/* Logo Section */}
				<Link
					href="/dashboard"
					className="lg:hidden flex items-center gap-1 group"
				>
					<div className="relative w-10 h-10 shrink-0 overflow-hidden">
						<Image
							src="/logo.png"
							alt="Kaaya Prime Logo"
							fill
							className="object-contain transition-transform group-hover:scale-105"
							priority
						/>
					</div>
					<div className="flex flex-col">
						<span className="font-cormorant font-bold text-xs leading-none tracking-tight text-[#DBD6AC]">
							KAAYA PRIME
						</span>
						<span className="text-[9px] uppercase tracking-[0.3em] text-[#DBD6AC]/50 mt-1">
							REALTY
						</span>
					</div>
				</Link>
			</div>

			{/* Right Side Actions */}
			<div className="flex items-center gap-2 ml-auto">
				{/* <button className="relative p-2.5 text-[#DBD6AC]/60 hover:text-[#DBD6AC] hover:bg-[#DBD6AC]/5 rounded-full transition-all mr-2">
					<Bell size={20} strokeWidth={1.5} />
					<span className="absolute top-3 right-3 w-1.5 h-1.5 bg-amber-500 rounded-full border border-[#2F4F4D]" />
				</button> */}

				{/* User Dropdown */}
				<div ref={dropdownRef} className="relative group py-4">
					<div
						onClick={() => setMobileOpen(!mobileOpen)}
						className="flex items-center gap-3 pl-4 border-l border-[#DBD6AC]/10 cursor-pointer select-none"
					>
						<div className="text-right hidden sm:block">
							<p className="text-xs font-semibold text-[#DBD6AC] tracking-wide leading-tight">
								{user?.username}
							</p>
							<p className="text-[10px] text-[#DBD6AC]/40 uppercase tracking-[0.15em] mt-0.5 font-medium">
								{user?.role}
							</p>
						</div>

						<div className="relative">
							<div className="w-10 h-10 rounded-full border border-[#DBD6AC]/20 flex items-center justify-center bg-[#DBD6AC] text-[#2F4F4D] font-bold text-xs shadow-inner">
								{getInitials(user?.username)}
							</div>
							<div className="absolute -bottom-1 -right-1 bg-[#2F4F4D] rounded-full border border-[#DBD6AC]/10 p-0.5 shadow-lg">
								<ChevronDown
									size={10}
									className={`text-[#DBD6AC] transition-transform duration-300 
                                        ${mobileOpen ? "rotate-180" : "group-hover:rotate-180"}`}
								/>
							</div>
						</div>
					</div>

					{/* Dropdown Menu */}
					<div
						className={`
                        absolute right-0 top-full pt-2 w-64 transition-all duration-300 ease-out z-50
                        ${mobileOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 translate-y-2 invisible lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:visible"}
                    `}
					>
						<div className="bg-[#2F4F4D] border border-[#DBD6AC]/10 rounded-xl shadow-2xl overflow-hidden backdrop-blur-2xl">
							<div className="px-4 py-4 border-b border-[#DBD6AC]/5 bg-[#DBD6AC]/5 flex items-center gap-3">
								<div className="w-10 h-10 rounded-full bg-[#DBD6AC] text-[#2F4F4D] flex items-center justify-center font-bold text-xs">
									{getInitials(user?.username)}
								</div>
								<div className="flex-1 min-w-0">
									<p className="text-xs font-bold text-[#DBD6AC] truncate">
										{user?.username}
									</p>
									<p className="text-[10px] text-[#DBD6AC]/50 truncate">
										{user?.email}
									</p>
								</div>
							</div>
							<div className="p-1.5">
								<button
									onClick={handleLogout}
									disabled={isLoggingOut}
									className="w-full flex items-center gap-3 px-3 py-2.5 text-[11px] uppercase tracking-widest text-red-400/90 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all font-semibold cursor-pointer disabled:cursor-default"
								>
									<LogOut size={14} strokeWidth={2.5} />
									Sign Out
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</header>
	);
}
