"use client";

import {
	X,
	Calendar,
	MapPin,
	BedDouble,
	Bath,
	Maximize,
	Building2,
	Phone,
	Mail,
	CheckCircle2,
} from "lucide-react";
import Image from "next/image";
import { format } from "date-fns";
import type { LandingPage } from "@/api/landing.api";

interface ViewLandingModalProps {
	property: LandingPage | null;
	isOpen: boolean;
	onClose: () => void;
}

const ViewLandingModal = ({
	property,
	isOpen,
	onClose,
}: ViewLandingModalProps) => {
	if (!property || !isOpen) return null;

	const primaryImage = property.images[0] ?? "";

	const secondaryImages = property.images.slice(1);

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
						{primaryImage && (
							<Image
								src={primaryImage}
								alt={property.title}
								fill
								className="object-cover opacity-80"
							/>
						)}
						<div className="absolute inset-0 bg-linear-to-b from-transparent via-[#2F4F4D]/20 to-[#2F4F4D]" />

						<div className="absolute bottom-10 left-10 right-10">
							<span className="px-3 py-1 bg-[#DBD6AC] text-[#2F4F4D] text-[10px] font-bold tracking-[0.3em] uppercase mb-6 inline-block">
								{property.status} • For {property.listingType}
							</span>

							<h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-[#DBD6AC] leading-none max-w-3xl">
								{property.title}
							</h2>

							<div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#DBD6AC]/50 bg-black/70 backdrop-blur-md px-4 py-2 shadow-lg">
								<span className="hidden lg:block text-[10px] uppercase tracking-[0.25em] text-[#DBD6AC] font-bold">
									Slug:
								</span>

								<code className="font-mono text-sm text-[#DBD6AC] font-semibold lowercase">
									landing/{property.slug}
								</code>
							</div>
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
					<div className="py-7 px-5 md:px-10 mx-auto">
						{/* Description */}
						<div
							className="prose prose-invert prose-lg max-w-none
										text-[#DBD6AC]/90 leading-relaxed font-sans italic opacity-90
										[&>p]:mb-6 [&>p:last-child]:mb-0"
							dangerouslySetInnerHTML={{
								__html: property.description,
							}}
						/>

						{/* Specs */}
						{/* Property Specs */}
						<div className="mt-16 pt-12 border-t border-[#DBD6AC]/20">
							<h4 className="text-sm font-bold uppercase tracking-[0.2em] text-[#DBD6AC] mb-8">
								Property Specs
							</h4>

							<div className="grid grid-cols-2 md:grid-cols-3 gap-6">
								{property.specs.map((spec) => {
									const icon =
										spec.label === "Bedrooms" ? (
											<BedDouble
												size={16}
												className="text-[#DBD6AC]/60"
											/>
										) : spec.label === "Bathrooms" ? (
											<Bath
												size={16}
												className="text-[#DBD6AC]/60"
											/>
										) : spec.label === "Square Area" ? (
											<Maximize
												size={16}
												className="text-[#DBD6AC]/60"
											/>
										) : spec.label === "Property Type" ? (
											<Building2
												size={16}
												className="text-[#DBD6AC]/60"
											/>
										) : (
											<CheckCircle2
												size={16}
												className="text-[#DBD6AC]/60"
											/>
										);

									return (
										<div
											key={spec.label}
											className="flex items-center gap-3 border border-[#DBD6AC]/10 bg-black/10 p-4"
										>
											{icon}

											<div>
												<p className="text-[10px] uppercase tracking-widest text-[#DBD6AC]/50">
													{spec.label}
												</p>

												<p className="text-base font-semibold text-[#DBD6AC]">
													{spec.value}
												</p>
											</div>
										</div>
									);
								})}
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
											key={img}
											className="relative h-40 w-full overflow-hidden"
										>
											<Image
												src={img}
												alt={property.title}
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
								{property.floorPlan?.url && (
									<Image
										src={property.floorPlan.url}
										alt={
											property.floorPlan.label ||
											"Floor Plan"
										}
										fill
										className="object-cover"
									/>
								)}
							</div>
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
							<h4 className="text-sm font-bold uppercase tracking-[0.2em] text-[#DBD6AC] mb-8">
								Listing Agent
							</h4>

							<div className="border border-[#DBD6AC]/10 bg-white/5 rounded-2xl p-6">
								{/* Header */}
								<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
									<div>
										<h3 className="text-2xl font-bold uppercase text-white">
											{property.agent.name}
										</h3>
										<p className="text-xs uppercase tracking-[0.25em] text-[#DBD6AC]/60 mt-1">
											{property.agent.role}
										</p>
									</div>
								</div>

								{/* Contact */}
								<div className="mt-8 pt-6 border-t border-[#DBD6AC]/10 grid md:grid-cols-2 gap-6">
									{property.agent.phone && (
										<div className="flex items-center gap-4">
											<div className="w-10 h-10 rounded-full border border-[#DBD6AC]/20 flex items-center justify-center">
												<Phone
													size={16}
													className="text-[#DBD6AC]"
												/>
											</div>

											<div>
												<p className="text-[10px] uppercase tracking-widest text-[#DBD6AC]/50">
													Phone
												</p>
												<p className="font-medium">
													{property.agent.phone}
												</p>
											</div>
										</div>
									)}

									{property.agent.email && (
										<div className="flex items-center gap-4">
											<div className="w-10 h-10 rounded-full border border-[#DBD6AC]/20 flex items-center justify-center">
												<Mail
													size={16}
													className="text-[#DBD6AC]"
												/>
											</div>

											<div className="min-w-0">
												<p className="text-[10px] uppercase tracking-widest text-[#DBD6AC]/50">
													Email
												</p>
												<p className="font-medium break-all">
													{property.agent.email}
												</p>
											</div>
										</div>
									)}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ViewLandingModal;
