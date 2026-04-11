"use client";

import { useEffect, useState } from "react";
import {
	Plus,
	Search,
	ChevronLeft,
	ChevronRight,
	Pencil,
	Trash2,
	Link as LinkIcon,
	FileText,
	Layers,
	Eye,
	MoreVertical,
} from "lucide-react";
import ReactPaginate from "react-paginate";
import { Landing } from "@/api/landing.api";
import {
	useDeleteLandingPage,
	useLandingPages,
	useSearchLandingPages,
} from "@/queries/landing.query";
import { useDebounce } from "use-debounce";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";
import ViewPageModal from "./components/ViewPageModal";
import AddLandingPageModal from "./components/AddLandingPageModal";
import {
	useFloating,
	offset,
	flip,
	shift,
	useClick,
	useDismiss,
	useInteractions,
	FloatingPortal,
} from "@floating-ui/react";
import UpdateLandingPageModal from "./components/UpdateLandingPageModal";
import PageLoader from "@/components/PageLoader";
import { toast } from "sonner";

function ActionMenu({
	open,
	onOpenChange,
	children,
	content,
}: {
	open: boolean;
	onOpenChange: (v: boolean) => void;
	children: React.ReactNode;
	content: React.ReactNode;
}) {
	const { refs, floatingStyles, context } = useFloating({
		open,
		onOpenChange,
		placement: "bottom-end",
		middleware: [offset(6), flip(), shift()],
	});

	const click = useClick(context);
	const dismiss = useDismiss(context);

	const { getReferenceProps, getFloatingProps } = useInteractions([
		click,
		dismiss,
	]);

	return (
		<>
			<div
				ref={(node) => refs.setReference(node)}
				{...getReferenceProps()}
			>
				{children}
			</div>

			{open && (
				<FloatingPortal>
					<div
						ref={(node) => refs.setFloating(node)}
						style={floatingStyles}
						{...getFloatingProps()}
						className="z-50"
					>
						{content}
					</div>
				</FloatingPortal>
			)}
		</>
	);
}

const LandingPage = () => {
	const [search, setSearch] = useState("");
	const [isViewOpen, setIsViewOpen] = useState(false);
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);
	const [selectedPage, setSelectedPage] = useState<Landing | null>(null);
	const [isAddOpen, setIsAddOpen] = useState(false);
	const [isEditOpen, setIsEditOpen] = useState(false);
	const [editingPage, setEditingPage] = useState<Landing | null>(null);
	const [openMenuId, setOpenMenuId] = useState<string | null>(null);
	const [currentPage, setCurrentPage] = useState(0);
	const [itemsPerPage, setItemsPerPage] = useState(() =>
		typeof window !== "undefined" && window.innerWidth >= 1024 ? 7 : 8,
	);

	useEffect(() => {
		const updateItems = () => {
			const newItems = window.innerWidth >= 1024 ? 7 : 8;
			setItemsPerPage((prev) => {
				if (prev !== newItems) {
					setCurrentPage(0);
					return newItems;
				}
				return prev;
			});
		};

		window.addEventListener("resize", updateItems);
		return () => window.removeEventListener("resize", updateItems);
	}, []);

	const [debouncedSearch] = useDebounce(search, 500);
	const page = currentPage + 1;

	const { data, isLoading } = useLandingPages(page, itemsPerPage);
	const { mutate: deleteLanding } = useDeleteLandingPage();

	const { data: searchData, isFetching: isSearchLoading } =
		useSearchLandingPages(debouncedSearch, page, itemsPerPage);

	const pages = debouncedSearch.trim()
		? (searchData?.pages ?? [])
		: (data?.pages ?? []);

	const pagination = debouncedSearch.trim()
		? searchData?.pagination
		: data?.pagination;

	const pageCount = pagination?.totalPages ?? 0;

	const handlePageClick = ({ selected }: { selected: number }) => {
		setCurrentPage(selected);
	};

	const handleViewClick = (page: Landing) => {
		setSelectedPage(page);
		setIsViewOpen(true);
	};

	const handleEditClick = (page: Landing) => {
		setEditingPage(page);
		setIsEditOpen(true);
	};

	const handleDeleteClick = (page: Landing) => {
		setSelectedPage(page);
		setIsDeleteOpen(true);
	};

	const handleConfirmDelete = () => {
		if (!selectedPage?._id) return;

		deleteLanding(selectedPage._id, {
			onSuccess: () => {
				toast.success("Page deleted successfully");
				setIsDeleteOpen(false);
				setSelectedPage(null);
			},
			onError: () => {
				toast.error("Failed to delete page");
			},
		});
	};

	const getStatusStyles = (status: string) => {
		switch (status) {
			case "Published":
				return "border-emerald-500/50 text-emerald-400 bg-emerald-500/5";
			case "Draft":
				return "border-amber-500/50 text-amber-400 bg-amber-500/5";
			default:
				return "border-red-500/50 text-red-400 bg-red-500/5";
		}
	};

	if (isLoading && !debouncedSearch) return <PageLoader />;

	return (
		<div className="bg-[#2F4F4D] -m-4 min-h-screen text-[#DBD6AC] font-cormorant flex flex-col overflow-hidden">
			{/* --- TOP BAR (GRID) --- */}
			<div className="grid grid-cols-1 md:grid-cols-[auto_auto_1fr] border-b border-[#DBD6AC]/20 sticky top-0 bg-[#2F4F4D] z-50 shrink-0">
				<div className="h-16 flex items-center justify-center px-6 md:w-64 border-r border-b md:border-b-0 border-[#DBD6AC]/20 bg-[#DBD6AC] text-[#2F4F4D]">
					<h1 className="text-sm md:text-xl font-bold tracking-[0.2em] md:tracking-widest uppercase whitespace-nowrap">
						Landing Pages
					</h1>
				</div>

				<div className="h-16 flex items-center border-b md:border-b-0 md:border-r border-[#DBD6AC]/20">
					<button
						onClick={() => {
							setIsAddOpen(true);
						}}
						className="h-full w-full px-6 flex items-center justify-center gap-2 hover:bg-[#DBD6AC] hover:text-[#2F4F4D] transition-all duration-300 group cursor-pointer"
					>
						<Plus
							size={18}
							className="group-hover:rotate-90 transition-transform duration-300"
						/>
						<span className="uppercase text-[10px] md:text-xs font-bold tracking-widest whitespace-nowrap">
							New Page
						</span>
					</button>
				</div>

				<div className="relative h-16 flex items-center group/search">
					<Search
						className="absolute left-6 text-[#DBD6AC]/50 group-focus-within/search:text-[#DBD6AC] transition-colors"
						size={18}
					/>
					<input
						type="text"
						placeholder="SEARCH BY TITLE..."
						className="w-full h-full bg-transparent pl-16 pr-6 outline-none text-[#DBD6AC] placeholder:text-[#DBD6AC]/30 text-[10px] md:text-xs tracking-[0.2em] focus:bg-[#DBD6AC]/5"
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
				<style jsx>{`
					@media (max-width: 767px) {
						.grid {
							grid-template-columns: 1fr 1fr;
							grid-template-areas: "title button" "search search";
						}
						.grid > div:nth-child(1) {
							grid-area: title;
						}
						.grid > div:nth-child(2) {
							grid-area: button;
						}
						.grid > div:nth-child(3) {
							grid-area: search;
						}
					}
				`}</style>
			</div>

			{isSearchLoading && debouncedSearch.length > 0 && (
				<div className="h-0.5 w-full bg-[#DBD6AC]/10 overflow-hidden">
					<div className="h-full w-1/3 bg-[#DBD6AC] animate-[loading_1s_infinite]" />
				</div>
			)}

			<div className="p-4 flex-1 overflow-y-auto">
				{/* --- MOBILE LAYOUT: CARDS --- */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden">
					{pages.map((page: Landing) => (
						<div
							key={page._id}
							className="bg-[#DBD6AC]/5 border border-[#DBD6AC]/10 p-5 group transition-all duration-300 hover:border-[#DBD6AC]/30"
						>
							{/* Header Grid: Title and Status */}
							<div className="grid grid-cols-[1fr_auto] items-start gap-4 mb-4">
								<div className="flex items-center gap-3">
									<div className="p-2 bg-[#DBD6AC]/10 text-[#DBD6AC] shrink-0">
										<FileText size={16} />
									</div>
									<h3 className="text-sm font-bold uppercase tracking-widest leading-tight">
										{page.title}
									</h3>
								</div>
								<span
									className={`text-[8px] uppercase font-bold tracking-widest px-2 py-1 rounded-full border shrink-0 ${getStatusStyles(page.status)}`}
								>
									{page.status}
								</span>
							</div>

							{/* Info Grid: Metadata section */}
							<div className="grid grid-cols-2 border-y border-[#DBD6AC]/10 py-3 mb-4 gap-y-2">
								<div className="border-r border-[#DBD6AC]/10 pr-2">
									<p className="text-[9px] uppercase tracking-[0.2em] text-[#DBD6AC]/40 mb-1">
										Slug
									</p>
									<div className="flex items-center gap-1.5 text-[10px] font-mono italic text-[#DBD6AC]/80">
										<LinkIcon
											size={10}
											className="shrink-0"
										/>
										<span className="truncate">
											{page.slug}
										</span>
									</div>
								</div>
								<div className="pl-4">
									<p className="text-[9px] uppercase tracking-[0.2em] text-[#DBD6AC]/40 mb-1">
										Form Type
									</p>
									<div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-[#DBD6AC]/80">
										<Layers
											size={10}
											className="shrink-0"
										/>
										{page.formType}
									</div>
								</div>
							</div>

							<div className="mt-auto flex justify-between items-center">
								<button
									onClick={() => handleViewClick(page)}
									className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-[#DBD6AC]/70 hover:text-blue-400 transition-all cursor-pointer bg-transparent p-0 h-auto"
								>
									<Eye size={14} />
									<span>View</span>
								</button>

								<div className="flex gap-5 items-center">
									<button
										onClick={() => handleEditClick(page)}
										className="text-[#DBD6AC]/70 hover:text-white transition-colors cursor-pointer bg-transparent p-0 h-auto"
									>
										<Pencil size={14} />
									</button>

									<button
										onClick={() => handleDeleteClick(page)}
										className="text-[#DBD6AC]/50 hover:text-red-400 transition-colors cursor-pointer bg-transparent p-0 h-auto"
										aria-label="Delete page"
									>
										<Trash2 size={16} />
									</button>
								</div>
							</div>
						</div>
					))}
				</div>

				{/* --- DESKTOP LAYOUT: TABLE --- */}
				<div className="hidden lg:block">
					<div className="w-full overflow-x-auto custom-scrollbar">
						<table className="w-full text-left border-separate border-spacing-y-3 min-w-225">
							<thead>
								<tr className="text-[#DBD6AC]/40 text-[10px] uppercase tracking-[0.4em] font-bold">
									<th className="px-5 py-2">Page Title</th>
									<th className="px-5 py-2 w-[20%]">
										Custom Slug
									</th>
									<th className="px-5 py-2 w-[15%]">
										Form Type
									</th>
									<th className="px-5 py-2 text-center w-[15%]">
										Status
									</th>
									<th className="px-5 py-2 text-right w-25">
										Actions
									</th>
								</tr>
							</thead>
							<tbody>
								{pages.map((page: Landing) => (
									<tr
										key={page._id}
										className="bg-[#DBD6AC]/5 border border-[#DBD6AC]/10 hover:bg-[#DBD6AC]/10 transition-all duration-300 group"
									>
										{/* Title Column with truncation protection */}
										<td className="px-5 py-5 max-w-75">
											<div className="flex items-center gap-4 text-sm font-bold tracking-widest uppercase">
												<div className="p-2 bg-[#DBD6AC]/10 shrink-0">
													<FileText size={16} />
												</div>
												<span
													className="truncate block"
													title={page.title}
												>
													{page.title}
												</span>
											</div>
										</td>

										{/* Slug Column */}
										<td className="px-5 py-5">
											<div className="flex items-center gap-2 text-xs font-mono opacity-50 italic group-hover:opacity-100 transition-opacity">
												<LinkIcon
													size={12}
													className="shrink-0"
												/>
												<span className="truncate">
													/{page.slug}
												</span>
											</div>
										</td>

										{/* Form Type Column */}
										<td className="px-5 py-5 whitespace-nowrap">
											<div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
												<Layers
													size={14}
													className="text-[#DBD6AC]/30 shrink-0"
												/>
												<span className="px-2 py-1 border border-[#DBD6AC]/20 bg-[#DBD6AC]/5">
													{page.formType}
												</span>
											</div>
										</td>

										{/* Status Column */}
										<td className="px-5 py-5 text-center">
											<span
												className={`text-[9px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border inline-block whitespace-nowrap ${getStatusStyles(page.status)}`}
											>
												{page.status}
											</span>
										</td>

										{/* Actions Column */}
										<td className="px-5 py-5 text-right">
											<div className="flex justify-center">
												<ActionMenu
													open={
														openMenuId === page._id
													}
													onOpenChange={(v) =>
														setOpenMenuId(
															v ? page._id : null,
														)
													}
													content={
														<div className="bg-[#2F4F4D] border border-[#DBD6AC]/20 p-2 flex flex-col gap-1 min-w-35 backdrop-blur-md shadow-2xl">
															<button
																onClick={() => {
																	handleViewClick(
																		page,
																	);
																	setOpenMenuId(
																		null,
																	);
																}}
																className="flex items-center gap-3 px-3 py-2 text-[10px] uppercase tracking-widest font-bold hover:bg-[#DBD6AC]/10 hover:text-white transition-all cursor-pointer"
															>
																<Eye
																	size={14}
																	className="text-blue-400"
																/>
																View Page
															</button>

															<button
																onClick={() => {
																	handleEditClick(
																		page,
																	);
																	setOpenMenuId(
																		null,
																	);
																}}
																className="flex items-center gap-3 px-3 py-2 text-[10px] uppercase tracking-widest font-bold hover:bg-[#DBD6AC]/10 hover:text-white transition-all cursor-pointer"
															>
																<Pencil
																	size={14}
																	className="text-[#DBD6AC]/70"
																/>
																Edit Details
															</button>

															<div className="h-px bg-[#DBD6AC]/10 my-1" />

															<button
																onClick={() => {
																	handleDeleteClick(
																		page,
																	);
																	setOpenMenuId(
																		null,
																	);
																}}
																className="flex items-center gap-3 px-3 py-2 text-[10px] uppercase tracking-widest font-bold hover:bg-red-500/20 text-red-400/70 hover:text-red-400 transition-all cursor-pointer"
															>
																<Trash2
																	size={14}
																/>
																Delete
															</button>
														</div>
													}
												>
													<button className="p-2 hover:bg-[#DBD6AC]/10 text-[#DBD6AC]/40 hover:text-[#DBD6AC] transition-all cursor-pointer">
														<MoreVertical
															size={18}
														/>
													</button>
												</ActionMenu>
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					{/* Optional: Add a subtle hint that more content is available to the right on smaller tablets */}
					<style jsx>{`
						.custom-scrollbar::-webkit-scrollbar {
							height: 4px;
						}
						.custom-scrollbar::-webkit-scrollbar-track {
							background: rgba(219, 214, 172, 0.05);
						}
						.custom-scrollbar::-webkit-scrollbar-thumb {
							background: rgba(219, 214, 172, 0.2);
							border-radius: 10px;
						}
						.custom-scrollbar::-webkit-scrollbar-thumb:hover {
							background: rgba(219, 214, 172, 0.4);
						}
					`}</style>
				</div>
			</div>

			{/* --- PAGINATION --- */}
			<div className="border-t border-[#DBD6AC]/20 py-8 bg-[#2F4F4D] shrink-0">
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
					pageLinkClassName="px-4 py-2 block text-xs tracking-widest"
					activeClassName="bg-[#DBD6AC] !text-[#2F4F4D] font-bold"
					previousClassName="p-2 border border-[#DBD6AC]/20 hover:bg-[#DBD6AC]/10"
					nextClassName="p-2 border border-[#DBD6AC]/20 hover:bg-[#DBD6AC]/10"
					disabledClassName="opacity-20 !cursor-not-allowed"
				/>
			</div>

			<ViewPageModal
				isOpen={isViewOpen}
				onClose={() => setIsViewOpen(false)}
				page={selectedPage}
			/>

			<UpdateLandingPageModal
				isOpen={isEditOpen}
				onClose={() => {
					setIsEditOpen(false);
					setEditingPage(null);
				}}
				data={
					editingPage
						? {
								id: editingPage._id,
								title: editingPage.title,
								slug: editingPage.slug,
								content: editingPage.content,
								formType: editingPage.formType,
								status: editingPage.status,
								opportunity: editingPage.opportunity,
							}
						: null
				}
			/>

			<AddLandingPageModal
				isOpen={isAddOpen}
				onClose={() => {
					setIsAddOpen(false);
				}}
			/>

			<DeleteConfirmationModal
				isOpen={isDeleteOpen}
				onClose={() => setIsDeleteOpen(false)}
				onConfirm={handleConfirmDelete}
				title="Delete Landing Page"
				description={`This landing page "${
					selectedPage?.title || ""
				}" will be permanently removed.`}
				confirmText="Delete Page"
			/>
		</div>
	);
};

export default LandingPage;
