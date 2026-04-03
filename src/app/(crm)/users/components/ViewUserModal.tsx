"use client";

import { X, Mail, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ViewUserModalProps {
	isOpen: boolean;
	onClose: () => void;
	user: {
		name: string;
		email: string;
		role: string;
	} | null;
}

const ViewUserModal = ({ isOpen, onClose, user }: ViewUserModalProps) => {
	if (!user) return null;

	const initials = user.name
		.split(" ")
		.map((n) => n[0])
		.join("")
		.toUpperCase();

	return (
		<AnimatePresence>
			{isOpen && (
				<div className="fixed inset-0 z-100 flex items-center justify-center p-4">
					{/* Backdrop */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={onClose}
						className="absolute inset-0 bg-[#2F4F4D]/90 backdrop-blur-md cursor-pointer"
					/>

					{/* Modal Content */}
					<motion.div
						initial={{ opacity: 0, scale: 0.95, y: 20 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.95, y: 20 }}
						className="relative w-full max-w-sm bg-[#2F4F4D] border border-[#DBD6AC]/20 shadow-2xl overflow-hidden rounded-xl flex flex-col"
					>
						{/* Close Button */}
						<button
							onClick={onClose}
							className="absolute top-5 right-5 z-20 text-[#DBD6AC]/60 hover:text-[#DBD6AC] transition-colors p-1 cursor-pointer"
						>
							<X size={22} />
						</button>

						{/* Profile Header */}
						<div className="pt-12 pb-6 flex flex-col items-center bg-linear-to-b from-[#DBD6AC]/5 to-transparent">
							<div className="relative">
								<div className="w-20 h-20 rounded-full border border-[#DBD6AC]/40 flex items-center justify-center bg-[#DBD6AC]/10 text-[#DBD6AC] text-2xl font-light tracking-widest shadow-lg">
									{initials}
								</div>
							</div>

							<div className="mt-4 text-center px-6">
								<h2 className="text-xl font-semibold text-[#DBD6AC] tracking-tight">
									{user.name}
								</h2>
							</div>
						</div>

						{/* Information List */}
						<div className="px-8 pb-10 space-y-6">
							<div className="flex items-center gap-4 group">
								<div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#DBD6AC]/5 text-[#DBD6AC]/40 group-hover:text-[#DBD6AC]/80 transition-colors">
									<Mail size={18} />
								</div>
								<div className="flex flex-col">
									<span className="text-[11px] font-medium text-[#DBD6AC]/30 uppercase tracking-wider">
										Email Address
									</span>
									<span className="text-[#DBD6AC]/90 text-sm">
										{user.email}
									</span>
								</div>
							</div>

							<div className="flex items-center gap-4 group">
								<div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#DBD6AC]/5 text-[#DBD6AC]/40 group-hover:text-[#DBD6AC]/80 transition-colors">
									<Shield size={18} />
								</div>
								<div className="flex flex-col">
									<span className="text-[11px] font-medium text-[#DBD6AC]/30 uppercase tracking-wider">
										Role
									</span>
									<span className="text-[#DBD6AC]/90 text-sm uppercase tracking-wide">
										{user.role}
									</span>
								</div>
							</div>
						</div>
					</motion.div>
				</div>
			)}
		</AnimatePresence>
	);
};

export default ViewUserModal;
