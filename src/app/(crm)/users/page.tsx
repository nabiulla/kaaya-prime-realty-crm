"use client";

import { useState } from "react";
import {
	Search,
	Mail,
	ShieldCheck,
	ChevronLeft,
	ChevronRight,
	Eye,
	Pencil,
	Trash2,
	Plus,
} from "lucide-react";
import ReactPaginate from "react-paginate";
import { Role, User } from "@/api/users.api";
import { useDeleteUser, useSearchUsers, useUsers } from "@/queries/users.query";
import AddUserModal from "./components/AddUserModal";
import ViewUserModal from "./components/ViewUserModal";
import EditUserModal from "./components/EditUserModal";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";
import PageLoader from "@/components/PageLoader";
import { useDebounce } from "use-debounce";
import { toast } from "sonner";

type SelectedUser = {
	id: string;
	name: string;
	email: string;
	role: string;
};

const Users = () => {
	const [search, setSearch] = useState("");
	const [isAddOpen, setIsAddOpen] = useState(false);
	const [isViewOpen, setIsViewOpen] = useState(false);
	const [isEditOpen, setIsEditOpen] = useState(false);
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);
	const [selectedUser, setSelectedUser] = useState<SelectedUser | null>(null);
	const [currentPage, setCurrentPage] = useState(0);
	const itemsPerPage = 5;

	const { data, isLoading } = useUsers(currentPage + 1, itemsPerPage);
	const { mutate: deleteUser } = useDeleteUser();

	const normalizedSearch = search.trim().toLowerCase();

	const [debouncedSearch] = useDebounce(normalizedSearch, 300);

	const { data: searchData, isLoading: isSearching } = useSearchUsers(
		debouncedSearch,
		currentPage + 1,
		itemsPerPage,
	);

	const users = debouncedSearch ? searchData?.data || [] : data?.data || [];
	const pageCount = debouncedSearch
		? searchData?.pagination?.totalPages || 0
		: data?.pagination?.totalPages || 0;

	const handlePageClick = ({ selected }: { selected: number }) => {
		setCurrentPage(selected);
		window.scrollTo(0, 0);
	};

	const handleViewUser = (user: User) => {
		setSelectedUser({
			id: user._id,
			name: user.username,
			email: user.email,
			role: user.role,
		});
		setIsViewOpen(true);
	};

	const handleEditUser = (user: User) => {
		setSelectedUser({
			id: user._id,
			name: user.username,
			email: user.email,
			role: user.role,
		});
		setIsEditOpen(true);
	};

	const handleDeleteUser = (user: User) => {
		setSelectedUser({
			id: user._id,
			name: user.username,
			email: user.email,
			role: user.role,
		});
		setIsDeleteOpen(true);
	};

	const confirmDelete = () => {
		if (!selectedUser) return;

		deleteUser(selectedUser.id, {
			onSuccess: () => {
				toast.success("User deleted successfully");
				setIsDeleteOpen(false);
				setSelectedUser(null);
			},
			onError: () => {
				toast.error("Failed to delete user");
			},
		});
	};

	// Helper for role-based styling
	const getRoleStyles = (role: Role) => {
		switch (role) {
			case "admin":
				return "border-amber-500/50 text-amber-500 bg-amber-500/5";
			case "manager":
				return "border-blue-400/50 text-blue-400 bg-blue-400/5";
			case "editor":
				return "border-[#DBD6AC]/50 text-[#DBD6AC] bg-[#DBD6AC]/5";
			default:
				return "border-[#DBD6AC]/20 text-[#DBD6AC]/50";
		}
	};

	if (isLoading) {
		return <PageLoader />;
	}

	return (
		<div className="bg-[#2F4F4D] -m-4 min-h-screen text-[#DBD6AC] font-cormorant overflow-x-hidden flex flex-col">
			{/* --- TOP BAR --- */}
			<div className="flex flex-row border-b border-[#DBD6AC]/20 h-16 items-center sticky top-0 bg-[#2F4F4D] z-10 shrink-0">
				<div className="px-4 md:w-64 h-full flex items-center justify-center border-r border-[#DBD6AC]/20 bg-[#DBD6AC] text-[#2F4F4D]">
					<h1 className="text-lg md:text-xl font-bold tracking-widest uppercase whitespace-nowrap">
						Users
					</h1>
				</div>

				<div className="flex-1 h-full flex items-center relative border-r border-[#DBD6AC]/20">
					<Search
						className="absolute left-4 md:left-5 text-[#DBD6AC]/50"
						size={16}
					/>
					<input
						type="text"
						placeholder="SEARCH USERS..."
						className="w-full h-full bg-transparent pl-12 md:pl-14 outline-none text-[#DBD6AC] placeholder:text-[#DBD6AC]/30 text-[10px] md:text-xs tracking-tighter"
						onChange={(e) => {
							setSearch(e.target.value);
							setCurrentPage(0);
						}}
					/>
					{isSearching && debouncedSearch && (
						<div className="absolute right-4">
							<div className="w-3 h-3 border border-[#DBD6AC]/40 border-t-[#DBD6AC] rounded-full animate-spin" />
						</div>
					)}
				</div>

				<button
					onClick={() => setIsAddOpen(true)}
					className="h-full px-6 flex items-center gap-2 hover:bg-[#DBD6AC] hover:text-[#2F4F4D] transition-all duration-300 group cursor-pointer"
				>
					<Plus
						size={18}
						className="group-hover:rotate-90 transition-transform duration-300"
					/>
					<span className="hidden md:block uppercase text-xs font-bold tracking-widest">
						New User
					</span>
				</button>
			</div>

			{/* --- TABLE-STYLE LIST --- */}
			<div className="p-4 flex-1">
				<div className="w-full space-y-4">
					{users.map((user) => (
						<div
							key={user._id}
							className="group flex flex-col md:flex-row items-start md:items-center justify-between p-6 bg-[#DBD6AC]/5 border border-[#DBD6AC]/10 hover:border-[#DBD6AC]/40 transition-all duration-500"
						>
							<div className="flex items-center gap-6 mb-4 md:mb-0">
								<div className="w-12 h-12 flex items-center justify-center bg-[#DBD6AC] text-[#2F4F4D] rounded-full font-bold text-lg border-4 border-[#2F4F4D] shadow-xl">
									{user.username.charAt(0)}
								</div>
								<div>
									<h3 className="text-xl font-bold uppercase tracking-wider leading-none mb-1">
										{user.username}
									</h3>
									<div className="flex items-center gap-2 text-[12px] md:text-[13px] opacity-80 font-sans tracking-tight italic">
										<Mail size={12} /> {user.email}
									</div>
								</div>
							</div>

							<div className="flex flex-wrap items-center gap-4 md:gap-8 w-full md:w-auto">
								{/* Role Badge */}
								<div
									className={`px-4 py-1 border text-[10px] uppercase font-bold tracking-[0.2em] flex items-center gap-2 ${getRoleStyles(user.role)}`}
								>
									<ShieldCheck size={12} /> {user.role}
								</div>

								{/* Actions */}
								<div className="flex items-center gap-3 ml-auto">
									<button
										onClick={() => handleViewUser(user)}
										className="p-2 border border-[#DBD6AC]/20 hover:bg-[#DBD6AC]/10 transition-all cursor-pointer"
									>
										<Eye size={14} />
									</button>

									<button
										onClick={() => handleEditUser(user)}
										className="p-2 border border-[#DBD6AC]/20 hover:bg-[#DBD6AC]/10 transition-all cursor-pointer"
									>
										<Pencil size={14} />
									</button>

									<button
										onClick={() => handleDeleteUser(user)}
										className="p-2 border border-red-400/20 text-red-400 hover:bg-red-400/10 transition-all cursor-pointer"
									>
										<Trash2 size={14} />
									</button>
								</div>
							</div>
						</div>
					))}

					{isSearching && debouncedSearch.length > 0 && (
						<div className="h-0.5 w-full bg-[#DBD6AC]/10 overflow-hidden">
							<div className="h-full w-1/3 bg-[#DBD6AC] animate-[loading_1s_infinite]" />
						</div>
					)}

					{users.length === 0 && (
						<div className="py-20 text-center border border-dashed border-[#DBD6AC]/10">
							<p className="uppercase tracking-[0.5em] opacity-30 text-sm">
								No personnel found
							</p>
						</div>
					)}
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

			<AddUserModal
				isOpen={isAddOpen}
				onClose={() => setIsAddOpen(false)}
			/>

			<ViewUserModal
				isOpen={isViewOpen}
				onClose={() => setIsViewOpen(false)}
				user={selectedUser}
			/>

			<EditUserModal
				isOpen={isEditOpen}
				onClose={() => setIsEditOpen(false)}
				user={selectedUser}
			/>

			<DeleteConfirmationModal
				isOpen={isDeleteOpen}
				onClose={() => setIsDeleteOpen(false)}
				onConfirm={confirmDelete}
				title="Delete User"
				description={`Are you sure you want to delete ${selectedUser?.name}? This action cannot be undone.`}
				confirmText="Delete User"
				cancelText="Cancel"
			/>
		</div>
	);
};

export default Users;
