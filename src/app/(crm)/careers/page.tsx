"use client";

import { useState, useMemo } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import ReactPaginate from "react-paginate";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";
import { MobileCareers } from "./components/MobileCareers";
import { DesktopCareers } from "./components/DesktopCareers";
import { useDebounce } from "use-debounce";
import { toast } from "sonner";
import { useCareers, useDeleteCareer } from "@/queries/career.query";
import PageLoader from "@/components/PageLoader";

const Careers = () => {
	const [search, setSearch] = useState("");
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);
	const [selectedCareerId, setSelectedCareerId] = useState<string | null>(
		null,
	);
	const [currentPage, setCurrentPage] = useState(0);

	const careersPerPage = 5;

	const { data: careersResponse, isLoading } = useCareers(
		currentPage + 1,
		careersPerPage,
	);

	const { mutateAsync: deleteCareer } = useDeleteCareer();

	const normalizedSearch = search.trim().toLowerCase();
	const [debouncedSearch] = useDebounce(normalizedSearch, 300);

	const careers = careersResponse?.data ?? [];

	const filteredCareers = useMemo(() => {
		if (!debouncedSearch) return careers;

		return careers.filter(
			(career) =>
				career.fullName.toLowerCase().includes(debouncedSearch) ||
				career.email.toLowerCase().includes(debouncedSearch) ||
				career.location.toLowerCase().includes(debouncedSearch),
		);
	}, [debouncedSearch, careers]);

	const currentCareers = filteredCareers;

	const pageCount = careersResponse?.totalPages ?? 0;

	const offset = currentPage * careersPerPage;

	const handlePageClick = ({ selected }: { selected: number }) => {
		setCurrentPage(selected);
		window.scrollTo(0, 0);
	};

	const openDeleteModal = (id: string) => {
		setSelectedCareerId(id);
		setIsDeleteOpen(true);
	};

	const closeDeleteModal = () => {
		setIsDeleteOpen(false);
		setSelectedCareerId(null);
	};

	const confirmDelete = async () => {
		if (!selectedCareerId) return;

		try {
			await deleteCareer(selectedCareerId);

			toast.success("Application deleted successfully");

			if (currentCareers.length === 1 && currentPage > 0) {
				setCurrentPage(currentPage - 1);
			}

			closeDeleteModal();
		} catch (error) {
			console.error(error);
			toast.error("Failed to delete application");
		}
	};

	if (isLoading) {
		return <PageLoader />;
	}

	return (
		<div className="bg-[#2F4F4D] -m-4 min-h-screen text-[#DBD6AC] font-cormorant overflow-x-hidden">
			{/* Unified Top Bar */}
			<div className="flex flex-row border-b border-[#DBD6AC]/20 h-16 items-center sticky top-0 bg-[#2F4F4D] z-10">
				<div className="px-6 md:w-64 h-full flex items-center justify-center border-r border-[#DBD6AC]/20">
					<h1 className="text-lg md:text-xl font-bold tracking-widest uppercase whitespace-nowrap">
						Careers
					</h1>
				</div>
				<div className="flex-1 h-full flex items-center relative">
					<Search
						className="absolute left-4 md:left-5 text-[#DBD6AC]/50"
						size={16}
					/>
					<input
						type="text"
						placeholder="SEARCH APPLICATIONS..."
						className="w-full h-full bg-transparent pl-12 md:pl-14 outline-none text-[#DBD6AC] placeholder:text-[#DBD6AC]/30 text-[10px] md:text-xs tracking-tighter"
						onChange={(e) => {
							setSearch(e.target.value.toLowerCase());
							setCurrentPage(0);
						}}
					/>
				</div>
			</div>

			{/* Content Lists */}
			<div className="md:hidden p-4">
				<MobileCareers
					careers={currentCareers}
					onDelete={openDeleteModal}
				/>
			</div>
			<div className="hidden md:block">
				<DesktopCareers
					careers={currentCareers}
					onDelete={openDeleteModal}
				/>
			</div>

			{/* Zero State / Empty Results */}
			{filteredCareers.length === 0 && (
				<div className="flex flex-col items-center justify-center py-20 opacity-50">
					<Search size={32} className="mb-4" />
					<p className="text-sm tracking-widest uppercase">
						No applications found
					</p>
				</div>
			)}

			{/* Pagination */}
			{filteredCareers.length > 0 && (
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
						disabledClassName="opacity-20 !cursor-default"
						breakClassName="px-2 cursor-default"
					/>
					<div className="text-center mt-4 text-[10px] uppercase tracking-[0.3em] opacity-40">
						Showing {careersResponse?.total ? offset + 1 : 0} -{" "}
						{Math.min(
							offset + careersPerPage,
							careersResponse?.total ?? 0,
						)}{" "}
						of {careersResponse?.total ?? 0} applications
					</div>
				</div>
			)}

			<DeleteConfirmationModal
				isOpen={isDeleteOpen}
				onClose={closeDeleteModal}
				onConfirm={confirmDelete}
				title="Delete Application"
				description="This career application will be permanently removed. This action cannot be undone."
				confirmText="Delete Application"
				cancelText="Cancel"
			/>
		</div>
	);
};

export default Careers;
