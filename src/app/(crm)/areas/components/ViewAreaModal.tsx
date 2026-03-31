"use client";

import {
	X,
	Globe,
	MapPin,
	Search,
	ImageIcon,
	ExternalLink,
} from "lucide-react";
import Image from "next/image";
import { Area } from "../data/MOCK_AREAS";

interface ViewAreaModalProps {
	area: Area | null;
	isOpen: boolean;
	onClose: () => void;
}

const ViewAreaModal = ({ area, isOpen, onClose }: ViewAreaModalProps) => {
	if (!isOpen || !area) return null;

	return (
		<div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-10">
			<div
				className="absolute inset-0 bg-[#1A2E2C]/95 backdrop-blur-xl transition-opacity"
				onClick={onClose}
			/>

			<div className="relative w-full h-full md:h-auto max-w-6xl md:max-h-[85vh] overflow-hidden bg-[#2F4F4D] border-0 md:border md:border-[#DBD6AC]/20 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col md:flex-row text-[#DBD6AC] font-cormorant">
				<button
					onClick={onClose}
					className="absolute top-4 right-4 md:top-6 md:right-6 z-[110] p-3 bg-[#2F4F4D]/80 backdrop-blur-md border border-[#DBD6AC]/20 hover:bg-[#DBD6AC] hover:text-[#2F4F4D] transition-all duration-500 group cursor-pointer"
				>
					<X
						size={20}
						className="md:w-6 md:h-6 group-hover:rotate-90 transition-transform duration-300"
					/>
				</button>

				{/* LEFT COLUMN: Visual Statement */}
				<div className="relative w-full md:w-1/2 h-[30vh] md:h-auto shrink-0 border-b md:border-b-0 md:border-r border-[#DBD6AC]/10">
					<Image
						src={area.image}
						alt={area.name}
						fill
						className="object-cover"
						priority
					/>
					<div className="absolute inset-0 bg-gradient-to-t from-[#2F4F4D] via-transparent to-transparent md:bg-gradient-to-r md:from-[#2F4F4D]/40" />

					<div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10">
						<h2 className="text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tighter leading-none">
							{area.name}
						</h2>
					</div>
				</div>

				{/* RIGHT COLUMN: The Details */}
				<div className="flex-1 flex flex-col overflow-y-auto bg-[#2F4F4D] scrollbar-hide md:mt-10">
					<div className="p-6 md:p-10 space-y-4 md:space-y-8">
						<section className="relative">
							<div className="flex items-center gap-3 mb-3 opacity-40">
								<MapPin size={14} />
								<h4 className="text-[10px] uppercase tracking-[0.3em] font-bold">
									Description
								</h4>
							</div>
							<p className="text-sm md:text-lg italic leading-relaxed font-sans opacity-90">
								{area.content}
							</p>
						</section>

						<section className="flex flex-row gap-6 sm:gap-10">
							<div className="flex-1">
								<div className="flex items-center gap-2 mb-2 opacity-40">
									<Globe size={14} />
									<span className="text-[9px] uppercase tracking-widest font-bold">
										Slug
									</span>
								</div>
								<span className="text-[10px] font-mono bg-[#DBD6AC]/10 px-3 py-1 rounded-sm text-[#DBD6AC]">
									/{area.slug}
								</span>
							</div>
							<div className="flex-1">
								<div className="flex items-center gap-2 mb-2 opacity-40">
									<ImageIcon size={14} />
									<span className="text-[9px] uppercase tracking-widest font-bold">
										Image
									</span>
								</div>
								<a
									href={area.image}
									target="_blank"
									rel="noreferrer"
									className="inline-flex items-center gap-2 text-[10px] font-bold border-b border-[#DBD6AC]/40 hover:border-[#DBD6AC] transition-all pb-1 group uppercase tracking-widest"
								>
									View Source{" "}
									<ExternalLink
										size={10}
										className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
									/>
								</a>
							</div>
						</section>

						{/* Reduced pt-10 to pt-6 and space-y-10 to space-y-6 */}
						<div className="space-y-6 pt-6 border-t border-[#DBD6AC]/10 font-sans">
							<section>
								<div className="flex items-center gap-3 mb-4 opacity-40">
									<Search size={14} />
									<h4 className="text-[10px] uppercase tracking-[0.3em] font-bold">
										SEO
									</h4>
								</div>
								<div className="space-y-4 bg-[#DBD6AC]/[0.03] p-4 md:p-6 border-l border-[#DBD6AC]/20">
									<div className="group">
										<label className="text-[8px] uppercase tracking-widest text-[#DBD6AC]/40 block mb-1 font-bold">
											Meta Title
										</label>
										<p className="text-base italic font-medium leading-tight text-[#DBD6AC]">
											{area.metaTitle}
										</p>
									</div>
									<div>
										<label className="text-[8px] uppercase tracking-widest text-[#DBD6AC]/40 block mb-1 font-bold">
											Meta Description
										</label>
										<p className="text-xs opacity-60 leading-relaxed">
											{area.metaDescription}
										</p>
									</div>
								</div>
							</section>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ViewAreaModal;
