"use client";

import {
	X,
	MapPin,
	Info,
	Tag,
	Check,
	Video,
	LayoutTemplate,
	Hash,
	Building2,
} from "lucide-react";
import Gallery from "@/components/Gallery";
import { Property } from "@/api/properties.api";

interface ViewPropertyModalProps {
	property: Property | null;
	isOpen: boolean;
	onClose: () => void;
}

const isValidUrl = (url?: string) => {
	if (!url) return false;

	try {
		new URL(url);
		return true;
	} catch {
		return false;
	}
};

const ViewPropertyModal = ({
	property,
	isOpen,
	onClose,
}: ViewPropertyModalProps) => {
	if (!isOpen || !property) return null;

	const displayImages = Array.from(
		new Set([property.imageUrl, ...(property.images ?? [])]),
	).filter(Boolean);

	const formattedPrice = Number(property.price);

	return (
		<div
			onClick={onClose}
			className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 bg-[#2F4F4D]/90 backdrop-blur-md"
		>
			<div
				onClick={(e) => e.stopPropagation()}
				className="bg-[#2F4F4D] border border-[#DBD6AC]/30 w-full max-w-6xl max-h-[90vh] overflow-hidden relative shadow-2xl flex flex-col md:flex-row"
			>
				{/* Close */}
				<button
					onClick={onClose}
					className="absolute hidden md:block top-5 right-5 z-40 text-[#DBD6AC] hover:rotate-90 transition-transform duration-300 cursor-pointer bg-[#2F4F4D]/80 p-2 rounded-full border border-[#DBD6AC]/20"
				>
					<X size={20} />
				</button>

				{/* Gallery */}
				<div className="w-full md:w-3/5 h-[320px] md:h-auto md:min-h-[600px] relative bg-black/20 group shrink-0">
					<Gallery images={displayImages} className="h-full" />
				</div>

				{/* Details */}
				<div className="w-full md:w-2/5 p-6 md:p-8 overflow-y-auto custom-scrollbar text-[#DBD6AC]">
					<div className="space-y-8">
						{/* Header */}
						<div>
							<div className="flex flex-wrap gap-2 mb-4">
								<span className="bg-[#DBD6AC] text-[#2F4F4D] text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
									{property.status}
								</span>

								<span className="border border-[#DBD6AC]/30 text-[#DBD6AC] text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
									{property.type}
								</span>
							</div>

							<h2 className="text-3xl font-bold uppercase tracking-wide mb-3">
								{property.title}
							</h2>

							<div className="flex items-center gap-2 text-[#DBD6AC]/70 text-sm mb-6">
								<MapPin size={14} />
								<span>{property.location}</span>
							</div>

							<div className="flex items-center gap-3 border-b border-[#DBD6AC]/10 pb-6">
								<Tag size={22} />
								<div className="font-sans font-semibold text-3xl">
									{Number.isNaN(formattedPrice)
										? property.price
										: new Intl.NumberFormat("en-AE", {
												style: "currency",
												currency: "AED",
												maximumFractionDigits: 0,
											}).format(formattedPrice)}
								</div>
							</div>
						</div>

						{/* Specifications */}
						<div>
							<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2 mb-4">
								<Building2 size={12} />
								Specifications
							</label>

							{property.specs?.length ? (
								<div className="grid grid-cols-2 gap-4">
									{property.specs.map((spec, index) => (
										<div
											key={index}
											className="border border-[#DBD6AC]/10 p-3"
										>
											<p className="text-[10px] uppercase text-[#DBD6AC]/50 mb-1">
												{spec.label}
											</p>

											<p className="font-sans text-sm">
												{spec.value}
											</p>
										</div>
									))}
								</div>
							) : (
								<p className="text-sm text-[#DBD6AC]/60">
									No specifications available.
								</p>
							)}
						</div>

						{/* Overview */}
						<div>
							<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2 mb-3">
								<Info size={12} />
								Overview
							</label>

							<p className="text-sm leading-relaxed font-sans opacity-90">
								{property.description}
							</p>
						</div>

						{/* Amenities */}
						{property.amenities?.length > 0 && (
							<div>
								<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 block mb-4">
									Amenities
								</label>

								<div className="flex flex-wrap gap-2">
									{property.amenities.map(
										(amenity, index) => (
											<div
												key={index}
												className="text-[10px] uppercase tracking-widest border border-[#DBD6AC]/20 bg-[#DBD6AC]/5 px-3 py-2 flex items-center gap-2"
											>
												<Check
													size={10}
													className="text-[#DBD6AC]/60"
												/>
												{amenity}
											</div>
										),
									)}
								</div>
							</div>
						)}

						{/* Media */}
						{(isValidUrl(property.floorPlanUrl) ||
							isValidUrl(property.videoUrl)) && (
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#DBD6AC]/10">
								{isValidUrl(property.floorPlanUrl) && (
									<a
										href={property.floorPlanUrl}
										target="_blank"
										rel="noreferrer"
										className="flex items-center justify-center gap-2 border border-[#DBD6AC]/30 py-3 text-[10px] uppercase font-bold tracking-widest hover:bg-[#DBD6AC] hover:text-[#2F4F4D] transition-colors"
									>
										<LayoutTemplate size={14} />
										Floor Plan
									</a>
								)}

								{isValidUrl(property.videoUrl) && (
									<a
										href={property.videoUrl}
										target="_blank"
										rel="noreferrer"
										className="flex items-center justify-center gap-2 border border-[#DBD6AC]/30 py-3 text-[10px] uppercase font-bold tracking-widest hover:bg-[#DBD6AC] hover:text-[#2F4F4D] transition-colors"
									>
										<Video size={14} />
										Video Tour
									</a>
								)}
							</div>
						)}

						{/* Footer */}
						<div className="pt-4">
							<button
								onClick={onClose}
								className="w-full border border-[#DBD6AC]/30 py-4 text-[10px] uppercase font-bold tracking-[0.4em] hover:bg-[#DBD6AC] hover:text-[#2F4F4D] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
							>
								<X size={14} />
								Close Property
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ViewPropertyModal;
