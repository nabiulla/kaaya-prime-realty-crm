"use client";

import { useState } from "react";
import {
	Plus,
	Search,
	ChevronLeft,
	ChevronRight,
	Pencil,
	Trash2,
	Eye,
} from "lucide-react";
import ReactPaginate from "react-paginate";
import Image from "next/image";
import ViewAreaModal from "./components/ViewAreaModal";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";
import AddAreaModal from "./components/AddAreaModal";
import UpdateAreaModal from "./components/UpdateAreaModal";
import { useAreas, useDeleteArea, useSearchAreas } from "@/queries/areas.query";
import PageLoader from "@/components/PageLoader";
import { Area } from "@/api/areas.api";
import { toast } from "sonner";
import { useDebounce } from "use-debounce";

const Areas = () => {
	const [search, setSearch] = useState("");
	const [selectedArea, setSelectedArea] = useState<Area | null>(null);
	const [isViewModalOpen, setIsViewModalOpen] = useState(false);
	const [isAddModalOpen, setIsAddModalOpen] = useState(false);
	const [isEditModalOpen, setIsEditModalOpen] = useState(false);
	const [areaToEdit, setAreaToEdit] = useState<Area | null>(null);
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);
	const [areaToDelete, setAreaToDelete] = useState<Area | null>(null);
	const [currentPage, setCurrentPage] = useState(0);
	const itemsPerPage = 6;

	const [debouncedSearch] = useDebounce(search, 500);

	const { data: areasData, isLoading } = useAreas();
	const { mutate: deleteAreaMutate } = useDeleteArea();
	const areas = areasData?.data || [];

	const { data: searchData, isLoading: isSearchLoading } =
		useSearchAreas(debouncedSearch);

	const areasToShow =
		debouncedSearch.trim().length > 0
			? searchData?.data || []
			: areasData?.data || [];

	const pageCount = Math.ceil(areasToShow.length / itemsPerPage);
	const currentItems = areasToShow.slice(
		currentPage * itemsPerPage,
		(currentPage + 1) * itemsPerPage,
	);

	const handlePageClick = ({ selected }: { selected: number }) => {
		setCurrentPage(selected);
		window.scrollTo(0, 0);
	};

	const handleView = (area: Area) => {
		setSelectedArea(area);
		setIsViewModalOpen(true);
	};

	const handleEdit = (area: Area) => {
		setAreaToEdit(area);
		setIsEditModalOpen(true);
	};

	const handleDeleteClick = (area: Area) => {
		setAreaToDelete(area);
		setIsDeleteOpen(true);
	};

	const handleConfirmDelete = () => {
		if (!areaToDelete) return;

		deleteAreaMutate(areaToDelete._id, {
			onSuccess: () => {
				toast.success(
					`"${areaToDelete.name}" has been deleted successfully!`,
				);
				setIsDeleteOpen(false);
				setAreaToDelete(null);
			},
			onError: (error) => {
				toast.error(`Failed to delete area: ${error.message}`);
				setIsDeleteOpen(false);
				setAreaToDelete(null);
			},
		});
	};

	if (isLoading) {
		return <PageLoader />;
	}

	if (!areas && !isLoading) {
		return (
			<div className="flex justify-center items-center h-64 text-[#DBD6AC]">
				No areas found.
			</div>
		);
	}

	return (
		<div className="bg-[#2F4F4D] -m-4 min-h-screen text-[#DBD6AC] font-cormorant overflow-x-hidden flex flex-col">
			{/* --- TOP BAR --- */}
			<div className="flex flex-row border-b border-[#DBD6AC]/20 h-16 items-center sticky top-0 bg-[#2F4F4D] z-10 shrink-0">
				<div className="px-3 md:px-4 min-w-fit md:w-64 h-full flex items-center justify-center border-r border-[#DBD6AC]/20 bg-[#DBD6AC] text-[#2F4F4D]">
					<h1 className="text-sm md:text-xl font-bold tracking-[0.2em] md:tracking-widest uppercase whitespace-nowrap">
						<span>Areas</span>
					</h1>
				</div>

				<div className="flex-1 h-full flex items-center relative border-r border-[#DBD6AC]/20">
					<Search
						className="absolute left-4 md:left-5 text-[#DBD6AC]/50"
						size={16}
					/>
					<input
						type="text"
						placeholder="SEARCH AREAS..."
						className="w-full h-full bg-transparent pl-12 md:pl-14 outline-none text-[#DBD6AC] placeholder:text-[#DBD6AC]/30 text-[10px] md:text-xs tracking-tighter"
						onChange={(e) => {
							setSearch(e.target.value);
							setCurrentPage(0);
						}}
					/>
					{isSearchLoading && debouncedSearch && (
						<div className="absolute right-4">
							<div className="w-3 h-3 border border-[#DBD6AC]/40 border-t-[#DBD6AC] rounded-full animate-spin" />
						</div>
					)}
				</div>

				<button
					onClick={() => setIsAddModalOpen(true)}
					className="h-full px-6 flex items-center gap-2 hover:bg-[#DBD6AC] hover:text-[#2F4F4D] transition-all duration-300 group cursor-pointer"
				>
					<Plus
						size={18}
						className="group-hover:rotate-90 transition-transform duration-300"
					/>
					<span className="hidden md:block uppercase text-xs font-bold tracking-widest">
						New Area
					</span>
				</button>
			</div>

			{isSearchLoading && debouncedSearch.length > 0 && (
				<div className="h-0.5 w-full bg-[#DBD6AC]/10 overflow-hidden">
					<div className="h-full w-1/3 bg-[#DBD6AC] animate-[loading_1s_infinite]" />
				</div>
			)}

			{/* --- GRID --- */}
			<div className="p-4 flex-1">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{currentItems.map((area) => (
						<div
							key={area._id}
							className="group relative border border-[#DBD6AC]/10 bg-[#DBD6AC]/5 flex flex-col overflow-hidden"
						>
							{/* Image Container */}
							<div className="h-56 relative border-b border-[#DBD6AC]/10 overflow-hidden">
								<Image
									src={area.image}
									alt={area.name}
									fill
									className="object-cover group-hover:scale-105 transition-all duration-1000"
								/>
								<div className="absolute inset-0 bg-linear-to-t from-[#2F4F4D] to-transparent opacity-60" />

								<div className="absolute bottom-4 left-4 flex flex-col">
									<span className="text-[10px] uppercase tracking-[0.3em] font-sans font-bold opacity-60">
										Slug
									</span>
									<span className="text-xs italic">
										/{area.slug}
									</span>
								</div>
							</div>

							{/* Content */}
							<div className="p-6 flex flex-col flex-1">
								<div className="flex justify-between items-center mb-4">
									<h3 className="text-2xl font-bold uppercase tracking-wider">
										{area.name}
									</h3>
								</div>

								<p className="text-sm font-sans opacity-70 leading-relaxed mb-6 line-clamp-3 italic">
									{area.description}
								</p>

								{/* Actions */}
								<div className="mt-auto pt-6 border-t border-[#DBD6AC]/10 flex justify-between items-center">
									<button
										onClick={() => handleView(area)}
										className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold hover:text-white transition-colors cursor-pointer"
									>
										<Eye size={14} /> View Details
									</button>
									<div className="flex gap-4">
										<Pencil
											size={16}
											onClick={() => handleEdit(area)}
											className="hover:text-blue-400 transition-colors cursor-pointer"
										/>
										<Trash2
											size={16}
											onClick={() =>
												handleDeleteClick(area)
											}
											className="cursor-pointer hover:text-red-400 transition-colors"
										/>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>

			{/* --- PAGINATION --- */}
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
					disabledClassName="opacity-20 !cursor-not-allowed"
					breakClassName="px-2 cursor-default"
				/>
			</div>

			<AddAreaModal
				isOpen={isAddModalOpen}
				onClose={() => setIsAddModalOpen(false)}
			/>

			<ViewAreaModal
				area={selectedArea}
				isOpen={isViewModalOpen}
				onClose={() => setIsViewModalOpen(false)}
			/>

			<UpdateAreaModal
				isOpen={isEditModalOpen}
				onClose={() => {
					setIsEditModalOpen(false);
					setAreaToEdit(null);
				}}
				areaId={areaToEdit?._id}
				initialData={areaToEdit}
			/>

			<DeleteConfirmationModal
				isOpen={isDeleteOpen}
				onClose={() => setIsDeleteOpen(false)}
				onConfirm={handleConfirmDelete}
				title="Delete Area"
				description={`Are you sure you want to delete "${areaToDelete?.name}"? This action cannot be undone.`}
				confirmText="Delete Area"
				cancelText="Cancel"
			/>
		</div>
	);
};

export default Areas;
