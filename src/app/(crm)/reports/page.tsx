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
import {
	useDeleteReport,
	useReports,
	useSearchReports,
} from "@/queries/reports.query";
import { useDebounce } from "use-debounce";
import PageLoader from "@/components/PageLoader";
import ViewReportModal from "./components/ViewReportModal";
import AddReportModal from "./components/AddReportModal";
import UpdateReportModal from "./components/UpdateReportModal";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";
import { Report } from "@/api/reports.api";
import { toast } from "sonner";

const Reports = () => {
	const [search, setSearch] = useState("");
	const [isViewModalOpen, setIsViewModalOpen] = useState(false);
	const [selectedReport, setSelectedReport] = useState<Report | null>(null);
	const [isAddModalOpen, setIsAddModalOpen] = useState(false);
	const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
	const [editingReport, setEditingReport] = useState<Report | null>(null);
	const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
	const [reportToDelete, setReportToDelete] = useState<Report | null>(null);
	const [currentPage, setCurrentPage] = useState(0);
	const itemsPerPage = 6;

	const [debouncedSearch] = useDebounce(search, 500);

	const page = currentPage + 1;

	const { data, isLoading } = useReports(page, itemsPerPage);
	const { mutate: deleteReportMutate } = useDeleteReport();

	const { data: searchData, isFetching: isSearchLoading } = useSearchReports(
		debouncedSearch,
		page,
		itemsPerPage,
	);

	const reports = debouncedSearch.trim()
		? (searchData?.reports ?? [])
		: (data?.reports ?? []);

	const pagination = debouncedSearch.trim()
		? searchData?.pagination
		: data?.pagination;

	const pageCount = pagination?.totalPages ?? 0;

	const handlePageClick = ({ selected }: { selected: number }) => {
		setCurrentPage(selected);
		window.scrollTo(0, 0);
	};

	const handleView = (report: Report) => {
		setSelectedReport(report);
		setIsViewModalOpen(true);
	};

	const handleEdit = (report: Report) => {
		setEditingReport(report);
		setIsUpdateModalOpen(true);
	};

	const openDeleteModal = (report: Report) => {
		setReportToDelete(report);
		setIsDeleteModalOpen(true);
	};

	const confirmDelete = () => {
		if (!reportToDelete?._id) return;

		deleteReportMutate(reportToDelete._id, {
			onSuccess: () => {
				toast.success("Report deleted successfully");
				setIsDeleteModalOpen(false);
				setReportToDelete(null);
			},
			onError: () => {
				toast.error("Failed to delete report");
			},
		});
	};

	if (isLoading && !debouncedSearch) return <PageLoader />;

	return (
		<div className="bg-[#2F4F4D] -m-4 min-h-screen text-[#DBD6AC] font-cormorant overflow-x-hidden flex flex-col">
			{/* --- TOP BAR --- */}
			<div className="flex flex-row border-b border-[#DBD6AC]/20 h-16 items-center sticky top-0 bg-[#2F4F4D] z-10 shrink-0">
				<div className="px-3 md:px-4 min-w-fit md:w-64 h-full flex items-center justify-center border-r border-[#DBD6AC]/20 bg-[#DBD6AC] text-[#2F4F4D]">
					<h1 className="text-sm md:text-xl font-bold tracking-[0.2em] md:tracking-widest uppercase whitespace-nowrap">
						Reports
					</h1>
				</div>

				<div className="flex-1 h-full flex items-center relative border-r border-[#DBD6AC]/20">
					<Search
						className="absolute left-4 md:left-5 text-[#DBD6AC]/50"
						size={16}
					/>
					<input
						type="text"
						placeholder="SEARCH REPORTS..."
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
						New Report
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
					{reports.map((report: Report) => (
						<div
							key={report._id}
							className="group relative border border-[#DBD6AC]/10 bg-[#DBD6AC]/5 flex flex-col overflow-hidden"
						>
							{/* Image Header */}
							<div className="h-56 relative border-b border-[#DBD6AC]/10 overflow-hidden">
								<Image
									src={report.imageUrl}
									alt={report.title}
									fill
									className="object-cover group-hover:scale-105 transition-all duration-1000"
								/>
								<div className="absolute inset-0 bg-linear-to-t from-[#2F4F4D] to-transparent opacity-60" />

								<div className="absolute top-4 right-4">
									<span
										className={`px-3 py-1 text-[10px] uppercase font-sans font-bold border backdrop-blur-sm ${
											report.status === "PUBLISHED"
												? "border-emerald-500/50 text-emerald-400 bg-emerald-950/40"
												: "border-[#DBD6AC]/40 text-[#DBD6AC] bg-black/40"
										}`}
									>
										{report.status}
									</span>
								</div>
							</div>

							{/* Content */}
							<div className="p-6 flex flex-col flex-1">
								<h3 className="text-2xl font-bold uppercase tracking-wider mb-4 line-clamp-2">
									{report.title}
								</h3>
								<p className="text-sm font-sans opacity-70 leading-relaxed mb-6 line-clamp-3 italic">
									{report.description}
								</p>

								{/* Actions */}
								<div className="mt-auto pt-6 border-t border-[#DBD6AC]/10 flex justify-between items-center">
									<button
										onClick={() => handleView(report)}
										className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold hover:text-white transition-colors cursor-pointer"
									>
										<Eye size={14} /> View Details
									</button>
									<div className="flex gap-4">
										<Pencil
											size={16}
											onClick={() => handleEdit(report)}
											className="hover:text-blue-400 transition-colors cursor-pointer"
										/>
										<Trash2
											size={16}
											onClick={() =>
												openDeleteModal(report)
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
					onPageChange={handlePageClick}
					containerClassName="flex items-center justify-center gap-2"
					pageClassName="border border-[#DBD6AC]/20 hover:bg-[#DBD6AC]/10 transition-colors cursor-pointer"
					pageLinkClassName="px-4 py-2 block text-xs tracking-widest cursor-pointer"
					activeClassName="bg-[#DBD6AC] !text-[#2F4F4D] font-bold border-transparent cursor-default"
					previousClassName="p-2 border border-[#DBD6AC]/20 hover:bg-[#DBD6AC]/10 cursor-pointer"
					nextClassName="p-2 border border-[#DBD6AC]/20 hover:bg-[#DBD6AC]/10 cursor-pointer"
					disabledClassName="opacity-20 !cursor-not-allowed"
				/>
			</div>

			{editingReport && (
				<UpdateReportModal
					report={editingReport}
					isOpen={isUpdateModalOpen}
					onClose={() => setIsUpdateModalOpen(false)}
				/>
			)}

			<ViewReportModal
				report={selectedReport}
				isOpen={isViewModalOpen}
				onClose={() => setIsViewModalOpen(false)}
			/>

			<AddReportModal
				isOpen={isAddModalOpen}
				onClose={() => setIsAddModalOpen(false)}
			/>

			<DeleteConfirmationModal
				isOpen={isDeleteModalOpen}
				onClose={() => setIsDeleteModalOpen(false)}
				onConfirm={confirmDelete}
				title="Delete Report"
				description={`Are you sure you want to delete "${reportToDelete?.title}"? This action cannot be undone.`}
			/>
		</div>
	);
};

export default Reports;
