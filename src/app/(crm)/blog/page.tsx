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
	Calendar,
} from "lucide-react";
import ReactPaginate from "react-paginate";
import Image from "next/image";
import { format } from "date-fns";
import { useBlogs, useDeleteBlog, useSearchBlogs } from "@/queries/blogs.query";
import ViewBlogModal from "./components/ViewBlogModal";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";
import AddBlogModal from "./components/AddBlogModal";
import UpdateBlogModal from "./components/UpdateBlogModal";
import type { Blog } from "@/api/blogs.api";
import PageLoader from "@/components/PageLoader";
import { useDebounce } from "use-debounce";
import { toast } from "sonner";

const Blog = () => {
	const [search, setSearch] = useState("");
	const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
	const [isViewModalOpen, setIsViewModalOpen] = useState(false);
	const [isAddModalOpen, setIsAddModalOpen] = useState(false);
	const [isUpdateOpen, setIsUpdateOpen] = useState(false);
	const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);
	const [deletingBlog, setDeletingBlog] = useState<Blog | null>(null);
	const [currentPage, setCurrentPage] = useState(0);
	const itemsPerPage = 6;

	const [debouncedSearch] = useDebounce(search, 500);

	const { data: blogsData, isLoading } = useBlogs(
		currentPage + 1,
		itemsPerPage,
	);
	const { data: searchedBlogsData, isFetching: isSearchLoading } =
		useSearchBlogs(debouncedSearch, currentPage + 1, itemsPerPage);

	const blogs = blogsData?.data || [];
	const totalItems = blogsData?.pagination?.total || 0;

	const filtered = debouncedSearch.trim()
		? searchedBlogsData?.data || []
		: blogs;
	const totalItemsFiltered = debouncedSearch.trim()
		? searchedBlogsData?.pagination?.total || 0
		: totalItems;

	const pageCount = Math.ceil(totalItemsFiltered / itemsPerPage);
	const currentItems = filtered;

	const { mutate: deleteBlog } = useDeleteBlog();

	const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearch(e.target.value);
		setCurrentPage(0);
	};

	const handlePageClick = ({ selected }: { selected: number }) => {
		setCurrentPage(selected);
		window.scrollTo(0, 0);
	};

	const handleView = (blog: Blog) => {
		setSelectedBlog(blog);
		setIsViewModalOpen(true);
	};

	const handleDelete = () => {
		if (!deletingBlog) return;

		deleteBlog(deletingBlog._id, {
			onSuccess: () => {
				toast.success("Blog deleted successfully");
				setDeletingBlog(null);
				setIsDeleteOpen(false);
			},
			onError: () => {
				toast.error("Failed to delete blog");
			},
		});
	};

	if (isLoading) return <PageLoader />;

	return (
		<div className="bg-[#2F4F4D] -m-4 min-h-screen text-[#DBD6AC] font-cormorant overflow-x-hidden flex flex-col">
			{/* --- TOP BAR --- */}
			<div className="flex flex-row border-b border-[#DBD6AC]/20 h-16 items-center sticky top-0 bg-[#2F4F4D] z-10 shrink-0">
				<div className="px-4 min-w-fit md:w-64 h-full flex items-center justify-center border-r border-[#DBD6AC]/20 bg-[#DBD6AC] text-[#2F4F4D]">
					<h1 className="text-xl font-bold tracking-widest uppercase">
						Blogs
					</h1>
				</div>

				<div className="flex-1 h-full flex items-center relative border-r border-[#DBD6AC]/20">
					<Search
						className="absolute left-5 text-[#DBD6AC]/50"
						size={16}
					/>
					<input
						type="text"
						placeholder="SEARCH ARTICLES..."
						className="w-full h-full bg-transparent pl-14 outline-none text-[#DBD6AC] placeholder:text-[#DBD6AC]/30 text-xs tracking-tighter"
						onChange={handleSearch}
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
						className="group-hover:rotate-90 transition-transform"
					/>
					<span className="hidden md:block uppercase text-xs font-bold tracking-widest">
						New Post
					</span>
				</button>
			</div>

			{isSearchLoading && debouncedSearch.length > 0 && (
				<div className="h-0.5 w-full bg-[#DBD6AC]/10 overflow-hidden">
					<div className="h-full w-1/3 bg-[#DBD6AC] animate-[loading_1s_infinite]" />
				</div>
			)}

			{/* --- ARTICLE GRID --- */}
			<div className="p-4 flex-1">
				<div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
					{currentItems.map((blog) => (
						<div
							key={blog._id}
							className="group flex flex-col border border-[#DBD6AC]/10 bg-black/10"
						>
							{/* Image Header */}
							<div className="h-64 relative overflow-hidden">
								<Image
									src={blog.image}
									alt={blog.title}
									fill
									className="object-cover transition-transform duration-1000 group-hover:scale-110"
								/>
								<div className="absolute top-4 left-4">
									<span
										className={`px-3 py-1 text-[9px] uppercase font-bold tracking-widest backdrop-blur-md border border-[#DBD6AC]/30 ${
											blog.status === "PUBLISHED"
												? "bg-[#2F4F4D]/80 text-[#DBD6AC]"
												: "bg-zinc-800 text-zinc-400"
										}`}
									>
										{blog.status}
									</span>
								</div>
							</div>

							{/* Content */}
							<div className="p-6 flex flex-col flex-1">
								<div className="flex items-center gap-4 mb-4 text-[10px] uppercase tracking-[0.2em] opacity-50">
									<div className="flex items-center gap-3">
										<div className="text-[10px] uppercase tracking-[0.2em]">
											{blog.category}
										</div>

										<span className="w-1 h-1 rounded-full bg-[#DBD6AC]/40" />

										<div className="flex items-center gap-1">
											<Calendar size={12} />
											{format(
												new Date(blog.createdAt),
												"MMM dd, yyyy",
											)}
										</div>
									</div>
								</div>

								<h3 className="text-2xl font-bold uppercase leading-snug mb-4 group-hover:text-white transition-colors line-clamp-2">
									{blog.title}
								</h3>

								<div
									className="text-sm font-sans italic opacity-60 leading-relaxed mb-8 line-clamp-2 space-y-2"
									dangerouslySetInnerHTML={{
										__html: blog.content,
									}}
								/>

								{/* Footer Actions */}
								<div className="mt-auto pt-6 border-t border-[#DBD6AC]/10 flex justify-between items-center">
									<button
										onClick={() => handleView(blog)}
										className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold hover:text-white transition-all cursor-pointer"
									>
										<Eye size={14} /> Preview
									</button>

									<div className="flex gap-5">
										<Pencil
											size={16}
											className="hover:text-blue-400 transition-colors cursor-pointer"
											onClick={() => {
												setEditingBlog(blog);
												setIsUpdateOpen(true);
											}}
										/>
										<Trash2
											size={16}
											className="cursor-pointer hover:text-red-400 transition-colors"
											onClick={() => {
												setDeletingBlog(blog);
												setIsDeleteOpen(true);
											}}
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

			<ViewBlogModal
				blog={selectedBlog}
				isOpen={isViewModalOpen}
				onClose={() => setIsViewModalOpen(false)}
			/>

			<AddBlogModal
				isOpen={isAddModalOpen}
				onClose={() => setIsAddModalOpen(false)}
			/>

			{editingBlog && (
				<UpdateBlogModal
					key={editingBlog._id}
					isOpen={isUpdateOpen}
					onClose={() => {
						setIsUpdateOpen(false);
						setEditingBlog(null);
					}}
					post={editingBlog}
				/>
			)}

			<DeleteConfirmationModal
				isOpen={isDeleteOpen}
				onClose={() => {
					setIsDeleteOpen(false);
					setDeletingBlog(null);
				}}
				onConfirm={handleDelete}
				title="Delete Blog?"
				description="Are you sure you want to delete this blog post? This action cannot be undone."
			/>
		</div>
	);
};

export default Blog;
