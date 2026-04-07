"use client";

import { useState } from "react";
import {
	Mail,
	Phone,
	Calendar,
	Globe,
	Search,
	User,
	MessageSquare,
	ChevronLeft,
	ChevronRight,
} from "lucide-react";
import ReactPaginate from "react-paginate";
import { Lead, MOCK_LEADS } from "./data/MOCK_LEADS";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";

/* -------------------------------------------------------------------------- */
/* MOBILE CARDS                                                               */
/* -------------------------------------------------------------------------- */
const MobileLeads = ({
	leads,
	onDelete,
}: {
	leads: Lead[];
	onDelete: (id: string) => void;
}) => (
	<div className="flex flex-col gap-4 bg-[#2F4F4D]">
		{leads.map((lead) => (
			<div
				key={lead._id}
				className="border border-[#DBD6AC]/20 flex flex-col bg-[#DBD6AC]/5"
			>
				<div className="h-12 border-b border-[#DBD6AC]/20 flex items-center justify-between px-4 bg-[#DBD6AC] text-[#2F4F4D]">
					<div className="flex items-center gap-2">
						<User size={14} />
						<span className="font-bold uppercase tracking-widest text-xs">
							{lead.name}
						</span>
					</div>
					<span className="text-[9px] opacity-70 font-sans font-bold">
						{lead.createdAt}
					</span>
				</div>

				<div className="flex border-b border-[#DBD6AC]/10">
					<div className="flex-1 border-r border-[#DBD6AC]/10 h-14 flex flex-col justify-center items-center text-[10px] space-y-0.5">
						<div className="flex items-center gap-1">
							<Mail size={10} /> {lead.email}
						</div>
						<div className="flex items-center gap-1">
							<Phone size={10} /> {lead.phone}
						</div>
					</div>
					<div className="flex-1 h-14 flex flex-col justify-center items-center text-[10px]">
						<span className="text-[#DBD6AC] opacity-50 uppercase text-[8px] mb-0.5 tracking-tighter">
							Source
						</span>
						<span className="font-bold uppercase">
							{lead.source}
						</span>
					</div>
				</div>

				<div className="min-h-16 flex items-start justify-center p-4 italic text-[11px] text-center opacity-80 leading-snug">
					&quot;{lead.message}&quot;
				</div>

				<div className="flex justify-center p-3 border-t border-[#DBD6AC]/10">
					<button
						onClick={() => onDelete(lead._id)}
						className="text-red-400 text-[9px] uppercase tracking-widest hover:text-red-300"
					>
						Delete
					</button>
				</div>
			</div>
		))}
	</div>
);

/* -------------------------------------------------------------------------- */
/* DESKTOP TABLE                                                              */
/* -------------------------------------------------------------------------- */
const DesktopLeads = ({
	leads,
	onDelete,
}: {
	leads: Lead[];
	onDelete: (id: string) => void;
}) => (
	<div className="flex flex-col">
		<div className="grid grid-cols-6 border-b border-[#DBD6AC]/20 bg-[#DBD6AC] text-[#2F4F4D] h-10 items-center text-[10px] uppercase font-bold tracking-[0.2em]">
			<div className="border-r border-[#2F4F4D]/10 h-full flex items-center justify-center">
				Identity
			</div>
			<div className="border-r border-[#2F4F4D]/10 h-full flex items-center justify-center">
				Contact Details
			</div>
			<div className="border-r border-[#2F4F4D]/10 h-full flex items-center justify-center">
				Source
			</div>
			<div className="border-r border-[#2F4F4D]/10 h-full flex items-center justify-center">
				Inquiry
			</div>
			<div className="h-full flex items-center justify-center">
				Timestamp
			</div>
			<div className="h-full flex items-center justify-center">
				Action
			</div>
		</div>

		{leads.map((lead) => (
			<div
				key={lead._id}
				className="grid grid-cols-6 border-b border-[#DBD6AC]/10 h-24 items-stretch group hover:bg-[#DBD6AC]/5 transition-colors"
			>
				<div className="border-r border-[#DBD6AC]/10 flex items-center justify-center flex-col text-center">
					<User size={16} className="mb-1 opacity-50" />
					<span className="text-sm font-bold uppercase tracking-widest">
						{lead.name}
					</span>
				</div>
				<div className="border-r border-[#DBD6AC]/10 flex flex-col justify-center items-center text-[11px] space-y-1 px-2 text-center">
					<div className="flex items-center gap-2 truncate w-full justify-center">
						<Mail size={12} /> {lead.email}
					</div>
					<div className="flex items-center gap-2">
						<Phone size={12} /> {lead.phone}
					</div>
				</div>
				<div className="border-r border-[#DBD6AC]/10 flex flex-col justify-center items-center text-[11px]">
					<span className="bg-[#DBD6AC] text-[#2F4F4D] px-2 py-0.5 mb-1 font-bold">
						{lead.source}
					</span>
					<div className="flex items-center gap-1 opacity-50">
						<Globe size={10} /> {lead.page}
					</div>
				</div>
				<div className="border-r border-[#DBD6AC]/10 flex flex-col items-center justify-center px-4">
					<MessageSquare size={14} className="mb-2 opacity-30" />
					<p className="text-xs italic text-center leading-tight opacity-80 line-clamp-2">
						&quot;{lead.message}&quot;
					</p>
				</div>
				<div className="border-r border-[#DBD6AC]/10  flex flex-col justify-center items-center opacity-60">
					<Calendar size={14} />
					<span className="text-[10px] tracking-widest">
						{lead.createdAt}
					</span>
				</div>
				<div className="border-r border-[#DBD6AC]/10  flex flex-col justify-center items-center">
					<button
						onClick={() => onDelete(lead._id)}
						className="border border-red-500/40 px-3 py-1 text-red-400 text-[9px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all cursor-pointer"
					>
						Delete
					</button>
				</div>
			</div>
		))}
	</div>
);

/* -------------------------------------------------------------------------- */
/* MAIN COMPONENT                                                             */
/* -------------------------------------------------------------------------- */
const Leads = () => {
	const [search, setSearch] = useState("");
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);
	const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
	const [leads, setLeads] = useState(MOCK_LEADS);
	const [currentPage, setCurrentPage] = useState(0);
	const leadsPerPage = 5;

	// Filter logic
	const filteredLeads = leads.filter(
		(l) =>
			l.name.toLowerCase().includes(search.toLowerCase()) ||
			l.email.toLowerCase().includes(search.toLowerCase()),
	);

	const offset = currentPage * leadsPerPage;
	const currentLeads = filteredLeads.slice(offset, offset + leadsPerPage);
	const pageCount = Math.ceil(filteredLeads.length / leadsPerPage);

	const handlePageClick = ({ selected }: { selected: number }) => {
		setCurrentPage(selected);
		window.scrollTo(0, 0);
	};

	const openDeleteModal = (id: string) => {
		setSelectedLeadId(id);
		setIsDeleteOpen(true);
	};

	const closeDeleteModal = () => {
		setIsDeleteOpen(false);
		setSelectedLeadId(null);
	};

	const confirmDelete = () => {
		if (!selectedLeadId) return;

		setLeads((prev) => {
			const updated = prev.filter((l) => l._id !== selectedLeadId);

			const maxPage = Math.ceil(updated.length / leadsPerPage) - 1;
			if (currentPage > maxPage) setCurrentPage(Math.max(maxPage, 0));

			return updated;
		});

		closeDeleteModal();
	};

	return (
		<div className="bg-[#2F4F4D] -m-4 min-h-screen text-[#DBD6AC] font-cormorant overflow-x-hidden">
			{/* Unified Top Bar - Always shows Heading */}
			<div className="flex flex-row border-b border-[#DBD6AC]/20 h-16 items-center sticky top-0 bg-[#2F4F4D] z-10">
				<div className="px-6 md:w-64 h-full flex items-center justify-center border-r border-[#DBD6AC]/20">
					<h1 className="text-lg md:text-xl font-bold tracking-widest uppercase whitespace-nowrap">
						Leads
					</h1>
				</div>
				<div className="flex-1 h-full flex items-center relative">
					<Search
						className="absolute left-4 md:left-5 text-[#DBD6AC]/50"
						size={16}
					/>
					<input
						type="text"
						placeholder="SEARCH LEADS..."
						className="w-full h-full bg-transparent pl-12 md:pl-14 outline-none text-[#DBD6AC] placeholder:text-[#DBD6AC]/30 uppercase text-[10px] md:text-xs tracking-tighter"
						onChange={(e) => {
							setSearch(e.target.value);
							setCurrentPage(0);
						}}
					/>
				</div>
			</div>

			<div className="md:hidden p-4">
				<MobileLeads leads={currentLeads} onDelete={openDeleteModal} />
			</div>
			<div className="hidden md:block">
				<DesktopLeads leads={currentLeads} onDelete={openDeleteModal} />
			</div>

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
				<div className="text-center mt-4 text-[10px] uppercase tracking-[0.3em] opacity-40">
					Showing {offset + 1} -{" "}
					{Math.min(offset + leadsPerPage, filteredLeads.length)} of{" "}
					{filteredLeads.length} leads
				</div>
			</div>

			<DeleteConfirmationModal
				isOpen={isDeleteOpen}
				onClose={closeDeleteModal}
				onConfirm={confirmDelete}
				title="Delete Lead"
				description="This lead will be permanently removed. This action cannot be undone."
				confirmText="Delete Lead"
				cancelText="Cancel"
			/>
		</div>
	);
};

export default Leads;
