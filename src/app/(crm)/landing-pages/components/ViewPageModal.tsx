"use client";

import { X, FileText, Globe, Layers } from "lucide-react";
import { LandingPageData } from "../data/MOCK_LANDING_PAGES";

interface ViewPageModalProps {
	isOpen: boolean;
	onClose: () => void;
	page: LandingPageData | null;
}

const ViewPageModal = ({ isOpen, onClose, page }: ViewPageModalProps) => {
	if (!isOpen || !page) return null;

	const getStatusStyles = (status: string) => {
		switch (status) {
			case "Published":
				return "text-emerald-400 border-emerald-500/30 bg-emerald-500/5";
			case "Draft":
				return "text-amber-400 border-amber-500/30 bg-amber-500/5";
			default:
				return "text-red-400 border-red-500/30 bg-red-500/5";
		}
	};

	return (
		<div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6">
			{/* Backdrop */}
			<div
				className="absolute inset-0 bg-[#1a2e2d]/95 backdrop-blur-md"
				onClick={onClose}
			/>

			{/* Modal Content */}
			<div className="relative w-full max-w-5xl bg-[#2F4F4D] border border-[#DBD6AC]/20 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
				{/* Decorative Header Border */}
				<div className="h-1 w-full bg-linear-to-r from-transparent via-[#DBD6AC]/40 to-transparent shrink-0" />

				{/* Header: Adjusted padding for mobile */}
				<div className="flex justify-between items-center px-5 py-4 md:px-8 md:py-6 border-b border-[#DBD6AC]/10 shrink-0">
					<div className="flex items-center gap-3 md:gap-4">
						<div className="p-2 md:p-3 bg-[#DBD6AC]/10 text-[#DBD6AC] shrink-0">
							<FileText size={18} className="md:w-5 md:h-5" />
						</div>
						<div className="min-w-0">
							<p className="text-[8px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] text-[#DBD6AC]/40 font-bold mb-0.5 md:mb-1">
								Landing Page Details
							</p>
							<h2 className="text-sm md:text-xl font-bold uppercase tracking-widest leading-none truncate pr-2">
								{page.title}
							</h2>
						</div>
					</div>
					<button
						onClick={onClose}
						className="p-2 hover:bg-[#DBD6AC]/10 text-[#DBD6AC]/50 hover:text-[#DBD6AC] transition-colors cursor-pointer shrink-0"
					>
						<X size={20} />
					</button>
				</div>

				{/* Body: Scrollable area */}
				<div className="p-5 md:p-8 space-y-6 md:space-y-8 overflow-y-auto custom-scrollbar">
					{/* Top Row Stats: Stacks on mobile */}
					<div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
						<div className="space-y-1">
							<p className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40">
								Status
							</p>
							<span
								className={`inline-block px-3 py-1 border text-[9px] md:text-[10px] font-bold tracking-widest uppercase rounded-full ${getStatusStyles(page.status)}`}
							>
								{page.status}
							</span>
						</div>
						<div className="space-y-1">
							<p className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40">
								Form Type
							</p>
							<div className="flex items-center gap-2 text-[11px] md:text-xs font-bold uppercase tracking-widest">
								<Layers size={14} className="opacity-30" />
								{page.formType}
							</div>
						</div>
						<div className="space-y-1">
							<p className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40">
								Active Link
							</p>
							<div className="flex items-center gap-2 text-[11px] md:text-xs font-mono italic text-[#DBD6AC]/70 truncate">
								<Globe
									size={14}
									className="opacity-30 shrink-0"
								/>
								<span className="truncate">/{page.slug}</span>
							</div>
						</div>
					</div>

					{/* Content Preview Box */}
					<div className="space-y-3">
						<div className="flex items-center justify-between border-b border-[#DBD6AC]/10 pb-2">
							<p className="text-[9px] md:text-[10px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
								Content Preview
							</p>
						</div>
						<div className="prose prose-invert prose-lg max-w-none">
							<div
								className="text-[#DBD6AC]/90 leading-relaxed space-y-6"
								dangerouslySetInnerHTML={{
									__html: page.content,
								}}
							/>
						</div>
					</div>
				</div>
			</div>

			<style jsx>{`
				.custom-scrollbar::-webkit-scrollbar {
					width: 4px;
				}
				.custom-scrollbar::-webkit-scrollbar-track {
					background: rgba(219, 214, 172, 0.05);
				}
				.custom-scrollbar::-webkit-scrollbar-thumb {
					background: rgba(219, 214, 172, 0.2);
					border-radius: 10px;
				}
				.custom-scrollbar::-webkit-scrollbar-thumb:hover {
					background: rgba(219, 214, 172, 0.4);
				}
			`}</style>
		</div>
	);
};

export default ViewPageModal;
