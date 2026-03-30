"use client";

import React from "react";
import { X, AlertTriangle, ChevronRight } from "lucide-react";

interface DeleteModalProps {
	isOpen: boolean;
	onClose: () => void;
	onConfirm: () => void;
	title?: string;
	description?: string;
	confirmText?: string;
	cancelText?: string;
}

const DeleteConfirmationModal = ({
	isOpen,
	onClose,
	onConfirm,
	title = "Confirm Deletion",
	description = "This architectural record will be permanently removed from the portfolio. This action cannot be undone.",
	confirmText = "Confirm Delete",
	cancelText = "Cancel",
}: DeleteModalProps) => {
	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-[#1a2e2d]/80 backdrop-blur-md font-cormorant">
			{/* The Modal Card with Transparent Blur BG */}
			<div className="bg-[#2F4F4D]/40 border border-[#DBD6AC]/40 w-full max-w-md p-8 md:p-10 shadow-2xl relative overflow-hidden backdrop-blur-xl">
				{/* Subtle Gradient Glow */}
				<div className="absolute -top-20 -right-20 w-40 h-40 bg-[#DBD6AC]/10 rounded-full blur-[80px]" />

				{/* Close button */}
				<button
					onClick={onClose}
					className="absolute top-6 right-6 text-[#DBD6AC]/50 hover:text-[#DBD6AC] transition-transform hover:rotate-90 cursor-pointer p-1"
				>
					<X size={20} />
				</button>

				{/* Content */}
				<div className="flex flex-col items-center text-center space-y-4">
					<div className="p-3 bg-red-500/10 border border-red-500/30 rounded-full text-red-400 mb-2">
						<AlertTriangle size={28} />
					</div>

					<h2 className="text-2xl font-bold text-white uppercase tracking-tighter">
						{title}
					</h2>

					<p className="text-sm leading-relaxed italic text-[#DBD6AC]/80 font-sans px-4">
						&quot;{description}&quot;
					</p>
				</div>

				{/* Action Buttons */}
				<div className="flex flex-col gap-3 mt-10">
					<button
						onClick={onConfirm}
						className="w-full bg-red-600/20 border border-red-600/50 text-red-400 py-3 text-[10px] uppercase font-bold tracking-[0.4em] hover:bg-red-600 hover:text-white transition-all duration-500 flex items-center justify-center gap-2 group cursor-pointer"
					>
						{confirmText}
					</button>

					<button
						onClick={onClose}
						className="w-full bg-[#DBD6AC]/5 border border-[#DBD6AC]/30 py-3 text-[10px] uppercase font-bold tracking-[0.4em] text-[#DBD6AC] hover:bg-[#DBD6AC] hover:text-[#2F4F4D] transition-all duration-500 flex items-center justify-center gap-2 group cursor-pointer"
					>
						{cancelText}
						<ChevronRight
							size={14}
							className="group-hover:translate-x-1 transition-transform"
						/>
					</button>
				</div>
			</div>
		</div>
	);
};

export default DeleteConfirmationModal;
