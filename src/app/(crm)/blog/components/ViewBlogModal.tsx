"use client";

import { X, Calendar, Globe, FileText, Info, BarChart } from "lucide-react";
import Image from "next/image";
import { format } from "date-fns";
import { BlogEntry } from "../data/MOCK_BLOGS";

interface ViewBlogModalProps {
	blog: BlogEntry | null;
	isOpen: boolean;
	onClose: () => void;
}

const ViewBlogModal = ({ blog, isOpen, onClose }: ViewBlogModalProps) => {
	if (!blog || !isOpen) return null;

	return (
		<div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
			<div
				className="absolute inset-0 bg-[#2F4F4D]/95 backdrop-blur-md"
				onClick={onClose}
			/>

			<div className="relative w-full max-w-4xl max-h-[95vh] bg-[#2F4F4D] border border-[#DBD6AC]/20 flex flex-col overflow-hidden shadow-2xl">
				<button
					onClick={onClose}
					className="absolute top-6 right-6 z-50 p-2 bg-[#DBD6AC] text-[#2F4F4D] hover:scale-110 active:scale-95 transition-all rounded-full shadow-xl cursor-pointer"
				>
					<X size={20} />
				</button>

				<div className="flex-1 overflow-y-auto custom-scrollbar">
					<div className="relative h-[400px] w-full">
						<Image
							src={blog.image}
							alt={blog.title}
							fill
							className="object-cover opacity-80"
						/>
						<div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#2F4F4D]/20 to-[#2F4F4D]" />

						<div className="absolute bottom-10 left-10 right-10">
							<span className="px-3 py-1 bg-[#DBD6AC] text-[#2F4F4D] text-[10px] font-bold tracking-[0.3em] uppercase mb-6 inline-block">
								{blog.status}
							</span>
							<h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-[#DBD6AC] leading-none max-w-3xl">
								{blog.title}
							</h2>
						</div>
					</div>

					{/* 2. Metadata Strip */}
					<div className="px-10 py-3 md:py-6 border-b border-[#DBD6AC]/10 flex flex-wrap gap-2 md:gap-8 items-center bg-black/10">
						<div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#DBD6AC]/60">
							<Calendar size={14} className="text-[#DBD6AC]" />
							{format(new Date(blog.createdAt), "MMMM dd, yyyy")}
						</div>
						<div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#DBD6AC]/60">
							<FileText size={14} className="text-[#DBD6AC]" />
							Slug:{" "}
							<span className="text-[#DBD6AC]">/{blog.slug}</span>
						</div>
					</div>

					{/* 3. Article Content */}
					<div className="p-10 md:p-16 max-w-3xl mx-auto">
						<div className="prose prose-invert prose-lg max-w-none">
							<p className="text-2xl italic text-[#DBD6AC] font-cormorant leading-relaxed first-letter:text-7xl first-letter:font-bold first-letter:mr-4 first-letter:float-left first-letter:leading-none">
								{blog.content}
							</p>

							<p className="mt-8 text-[#DBD6AC]/70 font-sans leading-loose text-lg">
								At Kaaya Prime Realty, we believe that the
								architectural landscape of Dubai is evolving
								beyond mere aesthetics. The integration of smart
								technologies and sustainable materials is no
								longer a luxury but a standard expected by the
								discerning international investor. This article
								explores the nuances of that shift in 2026.
							</p>
						</div>

						{/* 4. SEO Section (Integrated into the flow) */}
						<div className="mt-20 pt-12 border-t border-[#DBD6AC]/20">
							<div className="flex items-center gap-3 mb-8">
								<Globe size={20} className="text-[#DBD6AC]" />
								<h4 className="text-sm font-bold uppercase tracking-[0.2em] text-[#DBD6AC]">
									Search Engine Optimization
								</h4>
							</div>

							<div className="grid grid-cols-1 gap-12">
								<div className="space-y-3">
									<label className="text-[10px] uppercase tracking-[0.2em] text-[#DBD6AC]/40 font-bold">
										Meta Title Tag
									</label>
									<p className="text-md font-sans text-[#DBD6AC]/90 border-l-2 border-[#DBD6AC]/30 pl-5 py-1">
										{blog.metaTitle}
									</p>
								</div>

								<div className="space-y-3">
									<label className="text-[10px] uppercase tracking-[0.2em] text-[#DBD6AC]/40 font-bold">
										Meta Description
									</label>
									<p className="text-md font-sans text-[#DBD6AC]/80 border-l-2 border-[#DBD6AC]/30 pl-5 py-1 leading-relaxed italic">
										{blog.metaDescription}
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ViewBlogModal;
