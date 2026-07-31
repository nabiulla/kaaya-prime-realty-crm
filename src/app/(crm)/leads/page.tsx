"use client";

import { useState } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import ReactPaginate from "react-paginate";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";
import { MobileLeads } from "./components/MobileLeads";
import { DesktopLeads } from "./components/DesktopLeads";
import { useLeads, useDeleteLead, useSearchLeads } from "@/queries/leads.query";
import { Lead } from "@/api/leads.api";
import PageLoader from "@/components/PageLoader";
import { useDebounce } from "use-debounce";
import { toast } from "sonner";
import { ExportLeads } from "./components/ExportLeads";

const Leads = () => {
	const [search, setSearch] = useState("");
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);
	const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
	const [currentPage, setCurrentPage] = useState(0);

	const leadsPerPage = 5;

	const { data, isLoading } = useLeads(currentPage + 1, leadsPerPage);

	const normalizedSearch = search.trim().toLowerCase();

	const [debouncedSearch] = useDebounce(normalizedSearch, 300);

	const { data: searchData, isFetching: isSearching } = useSearchLeads(
		debouncedSearch,
		currentPage + 1,
		leadsPerPage,
	);

	const deleteLeadMutation = useDeleteLead();

	const leads: Lead[] =
		debouncedSearch.length > 0
			? (searchData?.data ?? [])
			: (data?.data ?? []);

	const offset = currentPage * leadsPerPage;
	const currentLeads = leads;

	const pageCount =
		debouncedSearch.length > 0
			? (searchData?.pagination?.totalPages ?? 0)
			: (data?.pagination?.totalPages ?? 0);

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

		deleteLeadMutation.mutate(selectedLeadId, {
			onSuccess: () => {
				toast.success("Lead deleted successfully");
				closeDeleteModal();
			},
			onError: () => {
				toast.error("Failed to delete lead");
			},
		});
	};

	if (isLoading) {
		return <PageLoader />;
	}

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
						className="w-full h-full bg-transparent pl-12 md:pl-14 outline-none text-[#DBD6AC] placeholder:text-[#DBD6AC]/30 text-[10px] md:text-xs tracking-tighter"
						onChange={(e) => {
							setSearch(e.target.value.toLowerCase());
							setCurrentPage(0);
						}}
					/>
					{isSearching && debouncedSearch && (
						<div className="absolute right-4">
							<div className="w-3 h-3 border border-[#DBD6AC]/40 border-t-[#DBD6AC] rounded-full animate-spin" />
						</div>
					)}
				</div>

				<ExportLeads />
			</div>

			<div className="md:hidden p-4">
				<MobileLeads leads={currentLeads} onDelete={openDeleteModal} />
			</div>
			<div className="hidden md:block">
				<DesktopLeads leads={currentLeads} onDelete={openDeleteModal} />
			</div>

			{isSearching && debouncedSearch.length > 0 && (
				<div className="h-0.5 w-full bg-[#DBD6AC]/10 overflow-hidden">
					<div className="h-full w-1/3 bg-[#DBD6AC] animate-[loading_1s_infinite]" />
				</div>
			)}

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
					{Math.min(
						offset + leadsPerPage,
						search.length > 0
							? leads.length
							: (data?.pagination?.total ?? 0),
					)}{" "}
					of{" "}
					{search.length > 0
						? leads.length
						: (data?.pagination?.total ?? 0)}{" "}
					leads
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
