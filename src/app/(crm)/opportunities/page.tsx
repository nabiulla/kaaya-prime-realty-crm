"use client";

import { useState } from "react";
import {
	MapPin,
	Plus,
	Pencil,
	Trash2,
	Search,
	Clock,
	ChevronLeft,
	ChevronRight,
	Eye,
} from "lucide-react";
import ReactPaginate from "react-paginate";
import Image from "next/image";
import { Opportunity, MOCK_OPPORTUNITIES } from "./data/MOCK_OPPORTUNITIES";
import ViewOpportunityModal from "./components/ViewOpportunityModal";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";
import AddOpportunityModal from "./components/AddOpportunityModal";
import UpdateOpportunityModal from "./components/UpdateOpportunityModal";

const Opportunities = () => {
	const [search, setSearch] = useState("");
	const [viewingOpportunity, setViewingOpportunity] =
		useState<Opportunity | null>(null);
	const [isViewModalOpen, setIsViewModalOpen] = useState(false);
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);
	const [isAddModalOpen, setIsAddModalOpen] = useState(false);
	const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
	const [editingOpportunity, setEditingOpportunity] =
		useState<Opportunity | null>(null);
	const [currentPage, setCurrentPage] = useState(0);
	const itemsPerPage = 6;

	const filtered = MOCK_OPPORTUNITIES.filter(
		(opt) =>
			opt.title.toLowerCase().includes(search.toLowerCase()) ||
			opt.location.toLowerCase().includes(search.toLowerCase()),
	);

	const pageCount = Math.ceil(filtered.length / itemsPerPage);
	const currentItems = filtered.slice(
		currentPage * itemsPerPage,
		(currentPage + 1) * itemsPerPage,
	);

	const handlePageClick = ({ selected }: { selected: number }) => {
		setCurrentPage(selected);
		window.scrollTo(0, 0);
	};

	return (
		<div className="bg-[#2F4F4D] -m-4 min-h-screen text-[#DBD6AC] font-cormorant overflow-x-hidden flex flex-col">
			{/* --- TOP BAR --- */}
			<div className="flex flex-row border-b border-[#DBD6AC]/20 h-16 items-center sticky top-0 bg-[#2F4F4D] z-10 shrink-0">
				<div className="px-4 md:w-64 h-full flex items-center justify-center border-r border-[#DBD6AC]/20 bg-[#DBD6AC] text-[#2F4F4D]">
					<h1 className="text-lg md:text-xl font-bold tracking-widest uppercase whitespace-nowrap">
						Projects
					</h1>
				</div>

				<div className="flex-1 h-full flex items-center relative border-r border-[#DBD6AC]/20">
					<Search
						className="absolute left-4 md:left-5 text-[#DBD6AC]/50"
						size={16}
					/>
					<input
						type="text"
						placeholder="SEARCH PROJECTS..."
						className="w-full h-full bg-transparent pl-12 md:pl-14 outline-none text-[#DBD6AC] placeholder:text-[#DBD6AC]/30 uppercase text-[10px] md:text-xs tracking-tighter"
						onChange={(e) => {
							setSearch(e.target.value);
							setCurrentPage(0);
						}}
					/>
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
						New Project
					</span>
				</button>
			</div>

			{/* --- GRID LAYOUT --- */}
			<div className="p-4 flex-1">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{currentItems.map((opt) => (
						<div
							key={opt._id}
							className="group border border-[#DBD6AC]/20 bg-[#DBD6AC]/5 flex flex-col relative overflow-hidden"
						>
							{/* Status Badge */}
							<div className="absolute top-4 right-4 z-[5] bg-[#DBD6AC] text-[#2F4F4D] text-[9px] font-bold px-2 py-1 uppercase tracking-tighter">
								{opt.status}
							</div>

							<div className="h-48 w-full overflow-hidden relative border-b border-[#DBD6AC]/10">
								<Image
									src={opt.images?.[0]}
									alt={opt.title}
									fill
									className="object-cover group-hover:scale-110 transition-transform duration-700"
								/>

								<div className="absolute bottom-4 left-4 flex items-center gap-1 text-[10px] uppercase tracking-widest opacity-60">
									<Clock size={10} /> {opt.createdAt}
								</div>
							</div>

							{/* Content */}
							<div className="p-6 flex flex-col flex-1">
								<h3 className="text-xl font-bold uppercase tracking-wider mb-2 leading-tight">
									{opt.title}
								</h3>
								<div className="flex items-center gap-1 text-[#DBD6AC]/60 mb-4 text-xs italic">
									<MapPin size={12} /> {opt.location}
								</div>
								<p className="text-sm opacity-80 leading-relaxed line-clamp-2 mb-6 font-sans">
									{opt.description}
								</p>

								{/* Actions */}
								<div className="mt-auto pt-6 border-t border-[#DBD6AC]/10 flex items-center justify-between">
									<button
										title="View Details"
										className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold hover:text-white transition-colors cursor-pointer"
										onClick={() => {
											setViewingOpportunity(opt);
											setIsViewModalOpen(true);
										}}
									>
										<Eye size={16} />{" "}
										View Details
									</button>
									<div className="flex gap-4">
										<button
											className="hover:text-blue-400 transition-colors cursor-pointer"
											title="Edit"
											onClick={() => {
												setEditingOpportunity(opt);
												setIsUpdateModalOpen(true);
											}}
										>
											<Pencil size={16} />
										</button>
										<button
											className="hover:text-red-400 transition-colors cursor-pointer"
											title="Delete"
											onClick={() => {
												setViewingOpportunity(opt);
												setIsDeleteOpen(true);
											}}
										>
											<Trash2 size={16} />
										</button>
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

			<UpdateOpportunityModal
				key={editingOpportunity?._id}
				isOpen={isUpdateModalOpen}
				onClose={() => setIsUpdateModalOpen(false)}
				opportunity={editingOpportunity}
			/>

			<AddOpportunityModal
				isOpen={isAddModalOpen}
				onClose={() => setIsAddModalOpen(false)}
			/>

			<ViewOpportunityModal
				opportunity={viewingOpportunity}
				isOpen={isViewModalOpen}
				onClose={() => setIsViewModalOpen(false)}
			/>

			<DeleteConfirmationModal
				isOpen={isDeleteOpen}
				onClose={() => setIsDeleteOpen(false)}
				onConfirm={() => {
					if (viewingOpportunity) {
						console.log("Deleted:", viewingOpportunity._id);
					}
					setIsDeleteOpen(false);
				}}
				title="Delete Opportunity?"
				description="Are you sure you want to delete this opportunity? This action cannot be undone."
			/>
		</div>
	);
};

export default Opportunities;
