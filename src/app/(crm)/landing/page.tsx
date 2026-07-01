"use client";

import { useState } from "react";
import {
	MapPin,
	Calendar,
	BedDouble,
	Bath,
	Maximize,
	Eye,
	Pencil,
	Trash2,
	Search,
	Plus,
} from "lucide-react";
import Image from "next/image";
import { format } from "date-fns";
import ViewLandingModal from "./components/ViewLandingModal";
import { useLandingPages, useDeleteLanding } from "@/queries/landing.query";
import type { LandingPage } from "@/api/landing.api";
import AddLandingPageModal from "./components/AddLandingPageModal";
import EditLandingPageModal from "./components/EditLandingPageModal";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";
import PageLoader from "@/components/PageLoader";

const LandingPage = () => {
	const [selectedProperty, setSelectedProperty] =
		useState<LandingPage | null>(null);
	const [deletingProperty, setDeletingProperty] =
		useState<LandingPage | null>(null);

	const [isViewModalOpen, setIsViewModalOpen] = useState(false);
	const [isAddModalOpen, setIsAddModalOpen] = useState(false);
	const [isEditModalOpen, setIsEditModalOpen] = useState(false);
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);

	const { data, isLoading } = useLandingPages();

	const { mutate: deleteLanding } = useDeleteLanding();

	const landingPageData = data?.data ?? [];

	const [search, setSearch] = useState("");

	const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearch(e.target.value);
	};

	const handleAdd = () => {
		setSelectedProperty(null);
		setIsAddModalOpen(true);
	};

	const handleView = (property: LandingPage) => {
		setSelectedProperty(property);
		setIsViewModalOpen(true);
	};

	const handleEdit = (property: LandingPage) => {
		setSelectedProperty(property);
		setIsEditModalOpen(true);
	};

	const handleDelete = () => {
		if (!deletingProperty) return;

		deleteLanding(deletingProperty._id, {
			onSuccess: () => {
				setDeletingProperty(null);
				setIsDeleteOpen(false);
			},
		});
	};

	const filteredProperties = landingPageData.filter((property) => {
		const query = search.trim().toLowerCase();

		if (!query) return true;

		return [
			property.title,
			property.slug,
			property.status,
			property.currency,
			property.address.city,
			property.address.area,
			property.address.line,
		]
			.filter(Boolean)
			.some((value) => value.toLowerCase().includes(query));
	});

	if (isLoading) return <PageLoader />;

	return (
		<div className="bg-[#2F4F4D] -m-4 min-h-screen text-[#DBD6AC] font-cormorant overflow-x-hidden flex flex-col">
			{/* --- TOP BAR --- */}
			<div className="flex flex-row border-b border-[#DBD6AC]/20 h-16 items-center sticky top-0 bg-[#2F4F4D] z-10 shrink-0">
				<div className="px-4 min-w-fit md:w-64 h-full flex items-center justify-center border-r border-[#DBD6AC]/20 bg-[#DBD6AC] text-[#2F4F4D]">
					<h1 className="text-xl font-bold tracking-widest uppercase">
						Landing Pages
					</h1>
				</div>

				<div className="flex-1 h-full flex items-center relative border-r border-[#DBD6AC]/20">
					<Search
						className="absolute left-5 text-[#DBD6AC]/50"
						size={16}
					/>

					<input
						type="text"
						placeholder="SEARCH Landing Pages..."
						value={search}
						onChange={handleSearch}
						className="w-full h-full bg-transparent pl-14 outline-none text-[#DBD6AC] placeholder:text-[#DBD6AC]/30 text-xs tracking-tighter"
					/>
				</div>

				<button
					onClick={handleAdd}
					className="h-full px-6 flex items-center gap-2 hover:bg-[#DBD6AC] hover:text-[#2F4F4D] transition-all duration-300 group cursor-pointer"
				>
					<Plus
						size={18}
						className="group-hover:rotate-90 transition-transform"
					/>

					<span className="hidden md:block uppercase text-xs font-bold tracking-widest">
						New Landing Page
					</span>
				</button>
			</div>

			{/* --- PROPERTY GRID --- */}
			<div className="p-4 flex-1">
				<div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
					{filteredProperties.map((property) => {
						const primaryImage = property.images[0];

						return (
							<div
								key={property._id}
								className="group flex flex-col border border-[#DBD6AC]/10 bg-black/10"
							>
								{/* Image Header */}
								<div className="h-64 relative overflow-hidden">
									<Image
										src={primaryImage}
										alt={property.title}
										fill
										className="object-cover transition-transform duration-1000 group-hover:scale-110"
									/>
									<div className="absolute top-4 left-4">
										<span
											className={`px-3 py-1 text-[9px] uppercase font-bold tracking-widest backdrop-blur-md border border-[#DBD6AC]/30 ${
												property.status === "Active"
													? "bg-[#2F4F4D]/80 text-[#DBD6AC]"
													: "bg-zinc-800 text-zinc-400"
											}`}
										>
											{property.status}
										</span>
									</div>

									{/* Slug */}
									<div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/70 to-transparent px-4 py-3">
										<p className="text-[11px] tracking-widest text-[#DBD6AC] drop-shadow-md">
											<span className="opacity-90 font-bold uppercase">
												Slug:
											</span>{" "}
											<span className="font-semibold lowercase">
												landing/{property.slug}
											</span>
										</p>
									</div>
								</div>

								{/* Content */}
								<div className="p-6 flex flex-col flex-1">
									<div className="flex items-center gap-4 mb-4 text-[10px] uppercase tracking-[0.2em] opacity-50">
										<div className="flex items-center gap-1">
											<MapPin size={12} />
											{property.address.city}
										</div>

										<span className="w-1 h-1 rounded-full bg-[#DBD6AC]/40" />

										<div className="flex items-center gap-1">
											<Calendar size={12} />
											{format(
												new Date(property.listedAt),
												"MMM dd, yyyy",
											)}
										</div>
									</div>

									<h3 className="text-2xl font-bold uppercase leading-snug mb-4 group-hover:text-white transition-colors line-clamp-2">
										{property.title}
									</h3>

									<div className="flex items-center gap-4 mb-6 text-xs opacity-60">
										<div className="flex items-center gap-1.5">
											<BedDouble size={14} />
											{property.specs.find(
												(s) => s.label === "Bedrooms",
											)?.value ?? "—"}
										</div>
										<div className="flex items-center gap-1.5">
											<Bath size={14} />
											{property.specs.find(
												(s) => s.label === "Bathrooms",
											)?.value ?? "—"}
										</div>
										<div className="flex items-center gap-1.5">
											<Maximize size={14} />
											{property.specs.find(
												(s) =>
													s.label === "Square Area",
											)?.value ?? "—"}
										</div>
									</div>

									<div className="text-2xl font-bold text-white mb-6">
										{property.currency} ${" "}
										{property.price.toLocaleString()}
										<span className="text-xs opacity-50 font-normal lowercase ml-2">
											/ {property.priceUnit}
										</span>
									</div>

									{/* Footer Actions */}
									<div className="mt-auto pt-6 border-t border-[#DBD6AC]/10 flex justify-between items-center">
										<button
											onClick={() => handleView(property)}
											className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold hover:text-white transition-all cursor-pointer"
										>
											<Eye size={14} /> View Details
										</button>

										<div className="flex gap-5">
											<Pencil
												size={16}
												className="hover:text-blue-400 transition-colors cursor-pointer"
												onClick={() =>
													handleEdit(property)
												}
											/>

											<Trash2
												size={16}
												className="cursor-pointer hover:text-red-400 transition-colors"
												onClick={() => {
													setDeletingProperty(
														property,
													);
													setIsDeleteOpen(true);
												}}
											/>
										</div>
									</div>
								</div>
							</div>
						);
					})}
				</div>
			</div>

			{selectedProperty && (
				<ViewLandingModal
					property={selectedProperty}
					isOpen={isViewModalOpen}
					onClose={() => setIsViewModalOpen(false)}
				/>
			)}

			{isAddModalOpen && (
				<AddLandingPageModal
					isOpen={isAddModalOpen}
					onClose={() => setIsAddModalOpen(false)}
					onCreate={(property) => {
						console.log(property);

						// later:
						// mutate(property)

						setIsAddModalOpen(false);
					}}
				/>
			)}

			{selectedProperty && (
				<EditLandingPageModal
					property={selectedProperty}
					isOpen={isEditModalOpen}
					onClose={() => {
						setIsEditModalOpen(false);
						setSelectedProperty(null);
					}}
				/>
			)}

			<DeleteConfirmationModal
				isOpen={isDeleteOpen}
				onClose={() => {
					setIsDeleteOpen(false);
					setDeletingProperty(null);
				}}
				onConfirm={handleDelete}
				title="Delete Landing Page?"
				description="Are you sure you want to delete this landing page? This action cannot be undone."
			/>
		</div>
	);
};

export default LandingPage;
