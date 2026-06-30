"use client";

import { Report } from "@/api/reports.api";
import { X, FileText, Info, ExternalLink } from "lucide-react";
import Image from "next/image";

interface ViewReportModalProps {
	report: Report | null;
	isOpen: boolean;
	onClose: () => void;
}

const ViewReportModal = ({ report, isOpen, onClose }: ViewReportModalProps) => {
	if (!isOpen || !report) return null;

	return (
		<div className="fixed inset-0 z-60 flex items-center justify-center p-4 md:p-6 font-cormorant">
			{/* Backdrop */}
			<div
				className="absolute inset-0 bg-[#2F4F4D]/80 backdrop-blur-sm"
				onClick={onClose}
			/>

			{/* Modal Container */}
			<div className="relative w-full max-w-5xl bg-[#2F4F4D] border border-[#DBD6AC]/30 shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-[90vh]">
				{/* Close Button */}
				<button
					onClick={onClose}
					className="absolute top-4 right-4 md:top-6 md:right-6 z-110 p-3 bg-[#2F4F4D]/80 backdrop-blur-md border border-[#DBD6AC]/20 hover:bg-[#DBD6AC] hover:text-[#2F4F4D] transition-all duration-500 group cursor-pointer"
				>
					<X
						size={20}
						className="md:w-6 md:h-6 group-hover:rotate-90 transition-transform duration-300"
					/>
				</button>

				{/* Left Side: Visual Header */}
				<div className="relative w-full md:w-120 h-64 md:h-auto border-b md:border-b-0 md:border-r border-[#DBD6AC]/20">
					<Image
						src={report.imageUrl}
						alt={report.title}
						fill
						className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
					/>
					<div className="absolute inset-0 bg-linear-to-t from-[#2F4F4D] via-transparent to-transparent opacity-80" />

					<div className="absolute bottom-6 left-6">
						<span
							className={`px-3 py-1 text-[10px] uppercase font-sans font-bold border backdrop-blur-md ${
								report.status === "PUBLISHED"
									? "border-emerald-500/50 text-emerald-400 bg-emerald-950/40"
									: "border-[#DBD6AC]/40 text-[#DBD6AC] bg-black/40"
							}`}
						>
							{report.status}
						</span>
					</div>
				</div>

				{/* Right Side: Details */}
				<div className="flex-1 p-8 md:p-12 overflow-y-auto bg-[#DBD6AC]/5">
					<div className="mb-8 md:mt-8">
						<div className="flex items-center gap-2 text-[#DBD6AC]/50 uppercase tracking-[0.3em] text-[10px] mb-2 font-sans font-bold">
							<Info size={12} />
							Document Overview
						</div>
						<h2 className="text-2xl md:text-3xl font-bold uppercase tracking-widest leading-tight">
							{report.title}
						</h2>
					</div>

					<div className="space-y-6">
						<div>
							<h4 className="text-[#DBD6AC] text-xs uppercase tracking-widest font-bold mb-3 border-b border-[#DBD6AC]/10 pb-1 w-fit font-sans">
								Description
							</h4>
							<p className="text-lg italic leading-relaxed opacity-80">
								{report.description}
							</p>
						</div>

						<div className="grid grid-cols-1 gap-6 pt-4">
							<div>
								<h4 className="text-[#DBD6AC]/50 text-[10px] uppercase tracking-widest font-bold mb-1 font-sans">
									Slug
								</h4>
								<div className="text-sm italic tracking-tighter">
									{report.slug}
								</div>
							</div>
							<div>
								<h4 className="text-[#DBD6AC]/50 text-[10px] uppercase tracking-widest font-bold mb-1 font-sans">
									Format
								</h4>
								<div className="flex items-center gap-2 text-sm uppercase tracking-tighter">
									<FileText
										size={14}
										className="text-[#DBD6AC]"
									/>
									PDF Document
								</div>
							</div>
						</div>
					</div>

					{/* Footer Action */}
					<div className="mt-12 pt-8 border-t border-[#DBD6AC]/10">
						<a
							href={report.fileUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center justify-center gap-3 w-full bg-[#DBD6AC] text-[#2F4F4D] py-4 px-8 uppercase text-xs font-bold tracking-[0.3em] hover:bg-white transition-all duration-300 group"
						>
							Download Report
							<ExternalLink
								size={14}
								className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
							/>
						</a>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ViewReportModal;
