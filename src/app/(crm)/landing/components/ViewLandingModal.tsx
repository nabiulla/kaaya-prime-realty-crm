"use client";

import {
	X,
	Calendar,
	MapPin,
	BedDouble,
	Bath,
	Maximize,
	Building2,
	ShieldCheck,
	Phone,
	Mail,
	Star,
	CheckCircle2,
	PlayCircle,
} from "lucide-react";
import Image from "next/image";
import { format } from "date-fns";
import type { PropertyListing } from "../data/MOCK_LANDING";

interface ViewLandingModalProps {
	property: PropertyListing | null;
	isOpen: boolean;
	onClose: () => void;
}

const ViewLandingModal = ({
	property,
	isOpen,
	onClose,
}: ViewLandingModalProps) => {
	if (!property || !isOpen) return null;

	const primaryImage =
		property.images.find((img) => img.isPrimary) || property.images[0];
	const secondaryImages = property.images.filter(
		(img) => img.url !== primaryImage.url,
	);

	return (
		<div className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-6">
			<div
				className="absolute inset-0 bg-[#2F4F4D]/95 backdrop-blur-md"
				onClick={onClose}
			/>

			<div className="relative w-full max-w-5xl max-h-[95vh] bg-[#2F4F4D] border border-[#DBD6AC]/20 flex flex-col overflow-hidden shadow-2xl">
				<button
					onClick={onClose}
					className="absolute top-6 right-6 z-50 p-2 bg-[#DBD6AC] text-[#2F4F4D] hover:scale-110 active:scale-95 transition-all rounded-full shadow-xl cursor-pointer"
				>
					<X size={20} />
				</button>

				<div className="flex-1 overflow-y-auto custom-scrollbar">
					{/* 1. Hero Section */}
					<div className="relative h-100 w-full">
						<Image
							src={primaryImage.url}
							alt={primaryImage.alt}
							fill
							className="object-cover opacity-80"
						/>
						<div className="absolute inset-0 bg-linear-to-b from-transparent via-[#2F4F4D]/20 to-[#2F4F4D]" />

						{property.verified && (
							<div className="absolute top-10 left-10 flex items-center gap-2 bg-[#2F4F4D]/80 backdrop-blur-md border border-[#DBD6AC]/30 px-3 py-1.5">
								<ShieldCheck
									size={14}
									className="text-[#DBD6AC]"
								/>
								<span className="text-[9px] uppercase font-bold tracking-widest text-[#DBD6AC]">
									Verified Listing
								</span>
							</div>
						)}

						{property.videoTourUrl && (
							<button className="absolute top-10 right-20 flex items-center gap-2 bg-[#DBD6AC] text-[#2F4F4D] px-4 py-2 hover:bg-white transition-colors cursor-pointer">
								<PlayCircle size={16} />
								<span className="text-[10px] uppercase font-bold tracking-widest">
									Video Tour
								</span>
							</button>
						)}

						<div className="absolute bottom-10 left-10 right-10">
							<span className="px-3 py-1 bg-[#DBD6AC] text-[#2F4F4D] text-[10px] font-bold tracking-[0.3em] uppercase mb-6 inline-block">
								{property.status} • For {property.listingType}
							</span>
							<h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-[#DBD6AC] leading-none max-w-3xl">
								{property.title}
							</h2>
						</div>
					</div>

					{/* 2. Metadata Strip */}
					<div className="px-10 py-3 md:py-6 border-b border-[#DBD6AC]/10 flex flex-wrap gap-3 md:gap-8 items-center bg-black/10">
						<div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#DBD6AC]/60">
							<Calendar size={14} className="text-[#DBD6AC]" />
							Listed{" "}
							{format(
								new Date(property.listedAt),
								"MMMM dd, yyyy",
							)}
						</div>

						<span className="w-1 h-1 rounded-full bg-[#DBD6AC]/30" />

						<div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#DBD6AC]/60">
							<MapPin size={14} className="text-[#DBD6AC]" />
							<span className="text-[#DBD6AC] font-semibold">
								{property.address.line}, {property.address.area}
								, {property.address.city}
							</span>
						</div>

						<span className="w-1 h-1 rounded-full bg-[#DBD6AC]/30" />

						<div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#DBD6AC]/60">
							<span className="text-[#DBD6AC] font-bold text-sm normal-case tracking-normal">
								{property.currency} ${" "}
								{property.price.toLocaleString()}
							</span>
							<span className="lowercase">
								/ {property.priceUnit}
							</span>
						</div>
					</div>

					{/* 3. Main Content */}
					<div className="p-10 md:p-16 max-w-3xl mx-auto">
						{/* Description */}
						<div className="prose prose-invert prose-lg max-w-none">
							<p className="text-[#DBD6AC]/90 leading-relaxed font-sans italic opacity-90">
								{property.description}
							</p>
						</div>

						{/* Specs */}
						<div className="mt-16 pt-12 border-t border-[#DBD6AC]/20">
							<h4 className="text-sm font-bold uppercase tracking-[0.2em] text-[#DBD6AC] mb-8">
								Property Details
							</h4>
							<div className="grid grid-cols-2 md:grid-cols-3 gap-6">
								{property.specs.map((spec) => (
									<div
										key={spec.label}
										className="flex flex-col gap-1 border-l-2 border-[#DBD6AC]/20 pl-4"
									>
										<span className="text-[9px] uppercase tracking-widest opacity-50">
											{spec.label}
										</span>
										<span
											className={`text-lg font-bold ${
												spec.valueColor ??
												"text-[#DBD6AC]"
											}`}
										>
											{spec.value}
										</span>
									</div>
								))}
							</div>
						</div>

						{/* Quick Glance */}
						<div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
							<div className="flex items-center gap-3 text-sm">
								<BedDouble
									size={16}
									className="text-[#DBD6AC]/60"
								/>
								{property.specs.find(
									(s) => s.label === "Bedrooms",
								)?.value ?? "—"}{" "}
								Beds
							</div>
							<div className="flex items-center gap-3 text-sm">
								<Bath size={16} className="text-[#DBD6AC]/60" />
								{property.specs.find(
									(s) => s.label === "Bathrooms",
								)?.value ?? "—"}{" "}
								Baths
							</div>
							<div className="flex items-center gap-3 text-sm">
								<Maximize
									size={16}
									className="text-[#DBD6AC]/60"
								/>
								{property.specs.find(
									(s) => s.label === "Square Area",
								)?.value ?? "—"}
							</div>
							<div className="flex items-center gap-3 text-sm">
								<Building2
									size={16}
									className="text-[#DBD6AC]/60"
								/>
								{property.specs.find(
									(s) => s.label === "Property Type",
								)?.value ?? "—"}
							</div>
						</div>

						{/* Amenities */}
						<div className="mt-16 pt-12 border-t border-[#DBD6AC]/20">
							<h4 className="text-sm font-bold uppercase tracking-[0.2em] text-[#DBD6AC] mb-8">
								Amenities
							</h4>
							<div className="grid grid-cols-2 md:grid-cols-3 gap-4">
								{property.amenities.map((amenity) => (
									<div
										key={amenity.label}
										className="flex items-center gap-2 text-sm text-[#DBD6AC]/90"
									>
										<CheckCircle2
											size={14}
											className="text-[#DBD6AC]/60 shrink-0"
										/>
										{amenity.label}
									</div>
								))}
							</div>
						</div>

						{/* Gallery */}
						{secondaryImages.length > 0 && (
							<div className="mt-16 pt-12 border-t border-[#DBD6AC]/20">
								<h4 className="text-sm font-bold uppercase tracking-[0.2em] text-[#DBD6AC] mb-8">
									Gallery
								</h4>
								<div className="grid grid-cols-2 md:grid-cols-3 gap-4">
									{secondaryImages.map((img) => (
										<div
											key={img.url}
											className="relative h-40 w-full overflow-hidden"
										>
											<Image
												src={img.url}
												alt={img.alt}
												fill
												className="object-cover"
											/>
										</div>
									))}
								</div>
							</div>
						)}

						{/* Floor Plan */}
						<div className="mt-16 pt-12 border-t border-[#DBD6AC]/20">
							<h4 className="text-sm font-bold uppercase tracking-[0.2em] text-[#DBD6AC] mb-8">
								Floor Plan
							</h4>
							<div className="relative h-80 w-full overflow-hidden mb-3">
								<Image
									src={property.floorPlan.url}
									alt={property.floorPlan.label}
									fill
									className="object-cover"
								/>
							</div>
							<span className="text-[10px] uppercase tracking-widest opacity-50">
								{property.floorPlan.label}
							</span>
						</div>

						{/* Neighborhood Insights */}
						<div className="mt-16 pt-12 border-t border-[#DBD6AC]/20">
							<h4 className="text-sm font-bold uppercase tracking-[0.2em] text-[#DBD6AC] mb-8">
								Neighborhood Insights
							</h4>
							<div className="flex flex-col divide-y divide-[#DBD6AC]/10">
								{property.neighborhoodInsights.map(
									(insight) => (
										<div
											key={insight.title}
											className="flex items-center justify-between py-4"
										>
											<div>
												<h4 className="text-base font-bold uppercase">
													{insight.title}
												</h4>
												<span className="text-xs opacity-50">
													{insight.subtitle}
												</span>
											</div>
											<div className="text-right">
												<div className="text-xs uppercase tracking-widest opacity-70">
													{insight.distance}
												</div>
												<div className="text-[10px] opacity-50">
													{insight.rating}
												</div>
											</div>
										</div>
									),
								)}
							</div>
						</div>

						{/* Highlights */}
						<div className="mt-16 pt-12 border-t border-[#DBD6AC]/20">
							<h4 className="text-sm font-bold uppercase tracking-[0.2em] text-[#DBD6AC] mb-8">
								Highlights
							</h4>
							<div className="flex flex-col gap-3">
								{property.highlights.map((h) => (
									<div
										key={h.text}
										className="flex items-center gap-2 text-sm text-[#DBD6AC]/90"
									>
										<CheckCircle2
											size={14}
											className="text-[#DBD6AC]/60 shrink-0"
										/>
										{h.text}
									</div>
								))}
							</div>
						</div>

						{/* Agent */}
						<div className="mt-20 pt-12 border-t border-[#DBD6AC]/20">
							<div className="flex items-center gap-3 mb-8">
								<h4 className="text-sm font-bold uppercase tracking-[0.2em] text-[#DBD6AC]">
									Listing Agent
								</h4>
							</div>

							<div className="flex items-center gap-4 mb-6">
								<div className="relative w-16 h-16 shrink-0 overflow-hidden border border-[#DBD6AC]/20">
									<Image
										src={property.agent.image}
										alt={property.agent.name}
										fill
										className="object-cover"
									/>
								</div>
								<div>
									<h4 className="text-lg font-bold uppercase">
										{property.agent.name}
									</h4>
									<span className="text-xs opacity-50 uppercase tracking-widest">
										{property.agent.role}
									</span>
								</div>
							</div>

							<div className="flex items-center gap-10 mb-6 pb-6 border-b border-[#DBD6AC]/10">
								<div className="flex flex-col">
									<span className="text-lg font-bold">
										{property.agent.dealsCount}
									</span>
									<span className="text-[9px] uppercase tracking-widest opacity-50">
										Deals Closed
									</span>
								</div>
								<div className="flex flex-col">
									<span className="text-lg font-bold flex items-center gap-1">
										<Star
											size={14}
											className="fill-[#DBD6AC] text-[#DBD6AC]"
										/>
										{property.agent.rating}
									</span>
									<span className="text-[9px] uppercase tracking-widest opacity-50">
										Rating
									</span>
								</div>
							</div>

							<div className="flex flex-wrap gap-6">
								{property.agent.phone && (
									<div className="flex items-center gap-3 text-sm">
										<Phone
											size={14}
											className="opacity-50"
										/>
										{property.agent.phone}
									</div>
								)}
								{property.agent.email && (
									<div className="flex items-center gap-3 text-sm break-all">
										<Mail
											size={14}
											className="opacity-50"
										/>
										{property.agent.email}
									</div>
								)}
							</div>

							<button className="mt-8 px-8 py-3 bg-[#DBD6AC] text-[#2F4F4D] uppercase text-xs font-bold tracking-widest hover:bg-white transition-colors cursor-pointer">
								Contact Agent
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ViewLandingModal;
