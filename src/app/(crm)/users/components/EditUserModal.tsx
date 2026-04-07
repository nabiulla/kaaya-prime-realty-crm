"use client";

import { useEffect } from "react";
import { X, User, Mail, Save } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import CustomSelect from "@/components/ui/CustomSelect";
import { useUpdateUser } from "@/queries/users.query";

const schema = z.object({
	name: z.string().min(2, "Please enter the user's full name"),
	email: z.string().email("Please enter a valid email address"),
	role: z.string().min(1, "Please select a role"),
});

type FormData = z.infer<typeof schema>;

interface EditUserModalProps {
	isOpen: boolean;
	onClose: () => void;
	user: {
		id: string;
		name: string;
		email: string;
		role: string;
	} | null;
}

const EditUserModal = ({ isOpen, onClose, user }: EditUserModalProps) => {
	const {
		register,
		handleSubmit,
		control,
		reset,
		formState: { errors },
	} = useForm<FormData>({
		resolver: zodResolver(schema),
		defaultValues: {
			name: "",
			email: "",
			role: "",
		},
	});

	const { mutate: updateUser, isPending } = useUpdateUser();

	useEffect(() => {
		if (!user) return;

		const timer = setTimeout(() => {
			reset({
				name: user.name,
				email: user.email,
				role: user.role.charAt(0).toUpperCase() + user.role.slice(1),
			});
		}, 0);

		return () => clearTimeout(timer);
	}, [user, reset]);

	const onSubmit = (data: FormData) => {
		if (!user) return;

		updateUser(
			{
				id: user.id,
				payload: {
					username: data.name,
					email: data.email,
					role: data.role.toLowerCase() as
						| "admin"
						| "manager"
						| "editor",
				},
			},
			{
				onSuccess: () => {
					onClose();
				},
			},
		);
	};

	return (
		<AnimatePresence>
			{isOpen && (
				<div className="fixed inset-0 z-100 flex items-center justify-center p-4">
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={onClose}
						className="absolute inset-0 bg-[#2F4F4D]/90 backdrop-blur-md cursor-pointer"
					/>

					<motion.div
						initial={{ opacity: 0, scale: 0.95, y: 20 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.95, y: 20 }}
						className="relative w-full max-w-md bg-[#2F4F4D] border border-[#DBD6AC]/30 shadow-2xl overflow-hidden rounded-sm flex flex-col"
					>
						{/* Header */}
						<div className="flex items-center justify-between p-4 border-b border-[#DBD6AC]/10 bg-[#DBD6AC] text-[#2F4F4D]">
							<div className="space-y-1">
								<h2 className="text-xl font-bold tracking-tight">
									Edit Profile
								</h2>
								<p className="text-[10px] uppercase tracking-widest font-bold opacity-70">
									Update details for{" "}
									{user?.name || "Team Member"}
								</p>
							</div>
							<button
								onClick={onClose}
								className="hover:rotate-90 transition-transform duration-500 p-2 border border-[#2F4F4D]/20 hover:border-[#2F4F4D] cursor-pointer rounded-full"
							>
								<X size={18} />
							</button>
						</div>

						<form
							onSubmit={handleSubmit(onSubmit)}
							className="p-8 space-y-7 overflow-y-auto max-h-[80vh] custom-scrollbar"
						>
							{/* Full Name */}
							<div className="relative group">
								<label className="text-[11px] font-bold uppercase tracking-wider text-[#DBD6AC]/60 mb-2 flex items-center gap-2">
									<User size={14} /> Full Name
								</label>
								<div className="flex items-center border-b border-[#DBD6AC]/20 group-focus-within:border-[#DBD6AC] transition-all duration-500 pb-2">
									<input
										{...register("name")}
										type="text"
										placeholder="Enter full name"
										className="bg-transparent w-full outline-none text-[#DBD6AC] text-base placeholder:text-[#DBD6AC]/20"
									/>
								</div>
								{errors.name && (
									<p className="text-red-400 text-xs mt-1 italic">
										{errors.name.message}
									</p>
								)}
							</div>

							{/* Email */}
							<div className="relative group">
								<label className="text-[11px] font-bold uppercase tracking-wider text-[#DBD6AC]/60 mb-2 flex items-center gap-2">
									<Mail size={14} /> Email Address
								</label>
								<div className="flex items-center border-b border-[#DBD6AC]/20 group-focus-within:border-[#DBD6AC] transition-all duration-500 pb-2">
									<input
										{...register("email")}
										type="email"
										placeholder="name@example.com"
										className="bg-transparent w-full outline-none text-[#DBD6AC] text-base placeholder:text-[#DBD6AC]/20"
									/>
								</div>
								{errors.email && (
									<p className="text-red-400 text-xs mt-1 italic">
										{errors.email.message}
									</p>
								)}
							</div>

							{/* Grid for Role and Status */}
							<div className="grid grid-cols-1 gap-6">
								<div className="space-y-2">
									<Controller
										control={control}
										name="role"
										defaultValue=""
										render={({ field }) => (
											<CustomSelect
												label="User Role"
												value={field.value}
												onChange={field.onChange}
												options={[
													"Admin",
													"Manager",
													"Editor",
												]}
												placeholder="Choose a role"
											/>
										)}
									/>
								</div>
							</div>

							{/* Action Button */}
							<div className="pt-4">
								<button
									type="submit"
									disabled={isPending}
									className="group relative w-full py-3 md:py-5 bg-[#DBD6AC] text-[#2F4F4D] overflow-hidden cursor-pointer rounded-sm shadow-lg active:scale-[0.98] transition-transform"
								>
									<div className="absolute inset-0 w-0 bg-[#2F4F4D] group-hover:w-full transition-all duration-500 ease-in-out" />
									<span className="relative z-10 font-bold uppercase tracking-widest text-sm group-hover:text-[#DBD6AC] transition-colors duration-500 flex items-center justify-center gap-3">
										<Save size={18} />
										{isPending
											? "Saving..."
											: "Save Changes"}
									</span>
								</button>
								<button
									type="button"
									onClick={onClose}
									className="w-full mt-4 text-[10px] uppercase tracking-widest text-[#DBD6AC]/40 hover:text-[#DBD6AC] transition-colors font-bold cursor-pointer"
								>
									Cancel and Go Back
								</button>
							</div>
						</form>
					</motion.div>
				</div>
			)}
		</AnimatePresence>
	);
};

export default EditUserModal;
