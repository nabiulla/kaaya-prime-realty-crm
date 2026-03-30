"use client";

import { useCallback, useEffect, useState } from "react";
import {
	X,
	MapPin,
	Calendar,
	Info,
	Tag,
	ChevronRight,
	ChevronLeft,
	Maximize2,
} from "lucide-react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Gallery from "@/components/Gallery";

interface Opportunity {
	_id: string;
	title: string;
	description: string;
	location: string;
	images: string[];
	status: string;
	createdAt: string;
}

interface ViewModalProps {
	opportunity: Opportunity | null;
	isOpen: boolean;
	onClose: () => void;
}

const ViewOpportunityModal = ({
	opportunity,
	isOpen,
	onClose,
}: ViewModalProps) => {
	if (!isOpen || !opportunity) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#2F4F4D]/90 backdrop-blur-md font-cormorant">
			<div className="bg-[#2F4F4D] border border-[#DBD6AC]/30 w-full max-w-5xl max-h-[90vh] overflow-hidden relative shadow-2xl flex flex-col md:flex-row">
				{/* Close Button */}
				<button
					onClick={onClose}
					className="absolute top-6 right-6 z-30 text-[#DBD6AC] hover:rotate-90 transition-transform duration-300 cursor-pointer bg-[#2F4F4D]/50 p-2 rounded-full border border-[#DBD6AC]/20"
				>
					<X size={20} />
				</button>

				{/* LEFT SIDE: Carousel Gallery */}
				<div className="w-full md:w-3/5 h-80 md:h-[70vh] relative bg-black/20 group">
					<Gallery
						images={opportunity.images}
						title={opportunity.title}
						caption={opportunity.status}
						className="h-full"
					/>
				</div>

				{/* RIGHT SIDE: Details */}
				<div className="w-full md:w-2/5 p-8 md:p-10 flex flex-col overflow-y-auto bg-[#2F4F4D] custom-scrollbar">
					<div className="space-y-8 my-auto">
						<div>
							<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2 mb-2">
								<MapPin size={12} /> Project Location
							</label>
							<p className="text-lg text-[#DBD6AC]">
								{opportunity.location}
							</p>
						</div>

						<div>
							<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2 mb-2">
								<Info size={12} /> Overview
							</label>
							<p className="text-sm leading-relaxed italic opacity-80 font-sans text-[#DBD6AC]">
								&quot;{opportunity.description}&quot;
							</p>
						</div>

						<div className="grid grid-cols-2 gap-4 pt-6 border-t border-[#DBD6AC]/10">
							<div>
								<label className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#DBD6AC]/40 block mb-1">
									Created On
								</label>
								<div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#DBD6AC]">
									<Calendar size={12} />{" "}
									{opportunity.createdAt}
								</div>
							</div>
							<div>
								<label className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#DBD6AC]/40 block mb-1">
									Reference
								</label>
								<div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#DBD6AC]">
									<Tag size={12} /> ID-
									{opportunity._id.slice(-5)}
								</div>
							</div>
						</div>

						{/* Pagination/Close */}
						<div className="pt-6">
							<button
								onClick={onClose}
								className="w-full border border-[#DBD6AC]/30 py-4 text-[10px] uppercase font-bold tracking-[0.4em] hover:bg-[#DBD6AC] hover:text-[#2F4F4D] transition-all duration-500 flex items-center justify-center gap-2 group cursor-pointer"
							>
								Exit Gallery{" "}
								<X
									size={14}
									className="group-hover:rotate-90 transition-transform"
								/>
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ViewOpportunityModal;
