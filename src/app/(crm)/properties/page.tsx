"use client";
import { useState } from "react";
import {
	MapPin,
	Plus,
	Pencil,
	Trash2,
	Search,
	ChevronLeft,
	ChevronRight,
	Eye,
	Tag,
} from "lucide-react";
import ReactPaginate from "react-paginate";
import Image from "next/image";
import AddPropertyModal from "./components/AddPropertyModal";
import { useProperties } from "@/queries/properties.query";
import { Property } from "@/api/properties.api";
import ViewPropertyModal from "./components/ViewPropertyModal";
import PageLoader from "@/components/PageLoader";

const Properties = () => {
	const [search, setSearch] = useState("");
	const [currentPage, setCurrentPage] = useState(0);
	const [selectedProperty, setSelectedProperty] = useState<Property | null>(
		null,
	);
	const [isAddModalOpen, setIsAddModalOpen] = useState(false);
	const [isViewModalOpen, setIsViewModalOpen] = useState(false);
	const itemsPerPage = 6;

	// Fetch properties using TanStack Query
	const { data, isLoading, isError } = useProperties();
	const properties = data?.data ?? [];

	const filteredProperties = properties.filter(
		(property) =>
			property.title.toLowerCase().includes(search.toLowerCase()) ||
			property.location.toLowerCase().includes(search.toLowerCase()) ||
			property.type.toLowerCase().includes(search.toLowerCase()),
	);

	const pageCount = Math.ceil(filteredProperties.length / itemsPerPage);
	const offset = currentPage * itemsPerPage;
	const currentItems = filteredProperties.slice(
		offset,
		offset + itemsPerPage,
	);

	const handlePageClick = ({ selected }: { selected: number }) => {
		setCurrentPage(selected);
		window.scrollTo(0, 0);
	};

	if (isLoading) {
		return <PageLoader />;
	}

	if (isError) {
		return (
			<div className="bg-[#2F4F4D] min-h-screen flex items-center justify-center font-serif text-red-400 -m-4">
				<div className="flex flex-col items-center gap-2">
					<p className="text-sm uppercase tracking-widest font-bold">
						Failed to load properties
					</p>
					<p className="text-xs text-white/50 tracking-widest">
						Please refresh the page and try again.
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className="bg-[#2F4F4D] -m-4 min-h-screen text-[#DBD6AC] font-serif overflow-x-hidden flex flex-col">
			{/* --- TOP BAR --- */}
			<div className="flex flex-row border-b border-[#DBD6AC]/20 h-16 items-center sticky top-0 bg-[#2F4F4D] z-10 shrink-0">
				<div className="px-4 md:w-64 h-full flex items-center justify-center border-r border-[#DBD6AC]/20 bg-[#DBD6AC] text-[#2F4F4D]">
					<h1 className="text-lg md:text-xl font-bold tracking-widest uppercase whitespace-nowrap">
						Properties
					</h1>
				</div>

				<div className="flex-1 h-full flex items-center relative border-r border-[#DBD6AC]/20">
					<Search
						className="absolute left-4 md:left-5 text-[#DBD6AC]/50"
						size={16}
					/>
					<input
						type="text"
						placeholder="SEARCH PROPERTIES..."
						value={search}
						className="w-full h-full bg-transparent pl-12 md:pl-14 outline-none text-[#DBD6AC] placeholder:text-[#DBD6AC]/30 text-[10px] md:text-xs tracking-tighter uppercase"
						onChange={(e) => {
							setSearch(e.target.value);
							setCurrentPage(0);
						}}
					/>
				</div>

				{/* <button
					onClick={() => setIsAddModalOpen(true)}
					className="h-full px-6 flex items-center gap-2 hover:bg-[#DBD6AC] hover:text-[#2F4F4D] transition-all duration-300 group cursor-pointer"
				>
					<Plus
						size={18}
						className="group-hover:rotate-90 transition-transform duration-300"
					/>
					<span className="hidden md:block uppercase text-xs font-bold tracking-widest">
						New Property
					</span>
				</button> */}
			</div>

			{/* --- GRID LAYOUT --- */}
			<div className="p-4 flex-1">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{currentItems.length > 0 ? (
						currentItems.map((property) => (
							<div
								key={property.id}
								className="group border border-[#DBD6AC]/20 bg-[#DBD6AC]/5 flex flex-col relative overflow-hidden"
							>
								{/* Status Badge */}
								<div className="absolute top-4 right-4 z-[5] bg-[#DBD6AC] text-[#2F4F4D] text-[9px] font-bold px-2 py-1 uppercase tracking-tighter shadow-sm">
									{property.status}
								</div>

								{/* Property Type Badge */}
								<div className="absolute top-4 left-4 z-[5] bg-[#2F4F4D]/80 backdrop-blur text-[#DBD6AC] text-[9px] font-bold px-2 py-1 border border-[#DBD6AC]/30 uppercase tracking-tighter">
									{property.type}
								</div>

								<div className="h-48 w-full overflow-hidden relative border-b border-[#DBD6AC]/10 bg-[#2F4F4D]">
									<Image
										src={property.imageUrl}
										alt={property.title}
										fill
										className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-80"
									/>

									<div className="absolute bottom-4 left-4 flex items-center gap-2 text-[10px] uppercase tracking-widest opacity-90 bg-black/50 px-2 py-1 backdrop-blur-sm text-white">
										<div className="flex items-center gap-1">
											<Eye size={10} />{" "}
											{property.images?.length || 0}{" "}
											Photos
										</div>
										{property.videoUrl && (
											<div className="flex items-center gap-1 border-l border-white/20 pl-2">
												<span>Video Tour</span>
											</div>
										)}
									</div>
								</div>

								{/* Content */}
								<div className="p-6 flex flex-col flex-1">
									<h3
										className="text-xl font-bold uppercase tracking-wider mb-2 leading-tight line-clamp-1"
										title={property.title}
									>
										{property.title}
									</h3>

									<div className="flex flex-col gap-1 mb-4 text-xs italic">
										<div
											className="flex items-center gap-1 text-[#DBD6AC]/60 truncate"
											title={property.location}
										>
											<MapPin
												size={12}
												className="shrink-0"
											/>{" "}
											{property.location}
										</div>
										<div className="flex items-center gap-1 text-[#DBD6AC]/80 font-sans font-semibold text-lg mt-1">
											<Tag
												size={14}
												className="shrink-0"
											/>{" "}
											{property.price}
										</div>
									</div>

									<p className="text-sm opacity-80 leading-relaxed line-clamp-2 mb-6 font-sans">
										{property.description}
									</p>

									{/* Actions */}
									<div className="mt-auto pt-6 border-t border-[#DBD6AC]/10 flex items-center justify-between">
										<button
											title="View Details"
											className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold hover:text-white transition-colors cursor-pointer"
											onClick={() => {
												setSelectedProperty(property);
												setIsViewModalOpen(true);
											}}
										>
											<Eye size={16} /> View Details
										</button>
										<div className="flex gap-4">
											<button
												className="hover:text-blue-400 transition-colors cursor-pointer"
												title="Edit"
												onClick={() =>
													console.log(
														"Edit Property:",
														property.id,
													)
												}
											>
												<Pencil size={16} />
											</button>
											<button
												className="hover:text-red-400 transition-colors cursor-pointer"
												title="Delete"
												onClick={() =>
													console.log(
														"Delete Property:",
														property.id,
													)
												}
											>
												<Trash2 size={16} />
											</button>
										</div>
									</div>
								</div>
							</div>
						))
					) : (
						// <div className="col-span-full text-center text-[#DBD6AC]/60 text-sm uppercase tracking-widest py-12">
						// 	No properties found matching &quot;{search}&quot;
						// </div>
						<div className="col-span-full text-center text-[#DBD6AC]/60 text-sm uppercase tracking-widest py-12">
							No properties found
						</div>
					)}
				</div>
			</div>

			{/* --- PAGINATION --- */}
			{pageCount > 1 && (
				<div className="border-t border-[#DBD6AC]/20 py-8 bg-[#2F4F4D]">
					<ReactPaginate
						previousLabel={<ChevronLeft size={18} />}
						nextLabel={<ChevronRight size={18} />}
						breakLabel="..."
						pageCount={pageCount}
						forcePage={currentPage}
						marginPagesDisplayed={1}
						pageRangeDisplayed={2}
						onPageChange={handlePageClick}
						containerClassName="flex items-center justify-center gap-2"
						pageClassName="border border-[#DBD6AC]/20 hover:bg-[#DBD6AC]/10 transition-colors cursor-pointer"
						pageLinkClassName="px-4 py-2 block text-xs tracking-widest cursor-pointer"
						activeClassName="bg-[#DBD6AC] !text-[#2F4F4D] font-bold border-transparent cursor-default"
						previousClassName="p-2 border border-[#DBD6AC]/20 hover:bg-[#DBD6AC]/10 cursor-pointer"
						nextClassName="p-2 border border-[#DBD6AC]/20 hover:bg-[#DBD6AC]/10 cursor-pointer"
						disabledClassName="opacity-20 !cursor-not-allowed hover:bg-transparent"
						breakClassName="px-2 cursor-default"
					/>
				</div>
			)}

			<AddPropertyModal
				isOpen={isAddModalOpen}
				onClose={() => setIsAddModalOpen(false)}
			/>

			<ViewPropertyModal
				property={selectedProperty}
				isOpen={isViewModalOpen}
				onClose={() => {
					setIsViewModalOpen(false);
					setSelectedProperty(null);
				}}
			/>
		</div>
	);
};

export default Properties;
