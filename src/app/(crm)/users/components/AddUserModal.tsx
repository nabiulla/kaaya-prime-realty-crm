"use client";

import { X, User, Mail, Lock, EyeOff, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import CustomSelect from "@/components/ui/CustomSelect";
import { useCreateUser } from "@/queries/users.query";
import { useState } from "react";

// Validation Schema
const schema = z.object({
	name: z.string().min(2, "Please enter the user's full name"),
	email: z.string().email("Please enter a valid email address"),
	password: z
		.string()
		.min(8, "Password must be at least 8 characters")
		.regex(/[A-Z]/, "Must include at least one uppercase letter")
		.regex(/[a-z]/, "Must include at least one lowercase letter")
		.regex(/[0-9]/, "Must include at least one number")
		.regex(/[^A-Za-z0-9]/, "Must include at least one special character"),
	role: z.string().min(1, "Please select a role for this user"),
});

type FormData = z.infer<typeof schema>;

interface AddUserModalProps {
	isOpen: boolean;
	onClose: () => void;
}

const AddUserModal = ({ isOpen, onClose }: AddUserModalProps) => {
	const [showPassword, setShowPassword] = useState(false);

	const { mutate: createUser, isPending } = useCreateUser();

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
			password: "",
		},
	});

	const handleClose = () => {
		reset();
		onClose();
	};

	const onSubmit = (data: FormData) => {
		createUser(
			{
				username: data.name,
				email: data.email,
				password: data.password,
				role: data.role.toLowerCase() as "admin" | "manager" | "editor",
			},
			{
				onSuccess: () => {
					handleClose();
				},
			},
		);
	};

	return (
		<AnimatePresence>
			{isOpen && (
				<div className="fixed inset-0 z-100 flex items-center justify-center p-4">
					{/* Backdrop */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={handleClose}
						className="absolute inset-0 bg-[#2F4F4D]/90 backdrop-blur-md cursor-pointer"
					/>

					{/* Modal Content */}
					<motion.div
						initial={{ opacity: 0, scale: 0.95, y: 20 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.95, y: 20 }}
						className="relative w-full max-w-md bg-[#2F4F4D] border border-[#DBD6AC]/30 shadow-2xl overflow-hidden font-sans flex flex-col rounded-sm"
					>
						{/* Header */}
						<div className="flex items-center justify-between p-4 border-b border-[#DBD6AC]/10 bg-[#DBD6AC] text-[#2F4F4D]">
							<div className="space-y-1">
								<h2 className="text-xl font-bold tracking-tight">
									Add New Team Member
								</h2>
								<p className="text-[10px] uppercase tracking-widest font-bold opacity-70">
									Account setup & permissions
								</p>
							</div>
							<button
								onClick={handleClose}
								className="hover:rotate-90 transition-transform duration-500 p-2 border border-[#2F4F4D]/20 hover:border-[#2F4F4D] cursor-pointer rounded-full"
							>
								<X size={18} />
							</button>
						</div>

						{/* Form Body - Single Column */}
						<form
							onSubmit={handleSubmit(onSubmit)}
							className="p-8 space-y-7 overflow-y-auto max-h-[80vh] custom-scrollbar"
						>
							<div className="space-y-7">
								{/* Full Name */}
								<div className="relative group">
									<label className="text-[11px] font-bold uppercase tracking-wider text-[#DBD6AC]/60 mb-2 flex items-center gap-2">
										<User size={14} /> Full Name
									</label>
									<div className="flex items-center border-b border-[#DBD6AC]/20 group-focus-within:border-[#DBD6AC] transition-all duration-500 pb-2">
										<input
											{...register("name")}
											type="text"
											placeholder="e.g. John Doe"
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
											placeholder="john@kaayaprime.com"
											className="bg-transparent w-full outline-none text-[#DBD6AC] text-base placeholder:text-[#DBD6AC]/20"
										/>
									</div>
									{errors.email && (
										<p className="text-red-400 text-xs mt-1 italic">
											{errors.email.message}
										</p>
									)}
								</div>

								{/* Password */}
								<div className="relative group">
									<label className="text-[11px] font-bold uppercase tracking-wider text-[#DBD6AC]/60 mb-2 flex items-center gap-2">
										<Lock size={14} /> Password
									</label>

									<div className="flex items-center border-b border-[#DBD6AC]/20 group-focus-within:border-[#DBD6AC] transition-all duration-500 pb-2">
										<input
											{...register("password")}
											type={
												showPassword
													? "text"
													: "password"
											}
											placeholder="Min. 8 characters"
											className="bg-transparent w-full outline-none text-[#DBD6AC] text-base placeholder:text-[#DBD6AC]/20"
										/>

										<button
											type="button"
											onClick={() =>
												setShowPassword(!showPassword)
											}
											className="ml-2 text-[#DBD6AC]/50 hover:text-[#DBD6AC] transition-colors cursor-pointer"
										>
											{showPassword ? (
												<EyeOff size={16} />
											) : (
												<Eye size={16} />
											)}
										</button>
									</div>

									{errors.password && (
										<p className="text-red-400 text-xs mt-1 italic">
											{errors.password.message}
										</p>
									)}

									<p className="text-[#DBD6AC]/50 text-[11px] mt-1">
										Must contain uppercase, lowercase,
										number & symbol
									</p>
								</div>

								{/* Role Select */}
								<div className="space-y-2">
									<Controller
										control={control}
										name="role"
										render={({ field }) => (
											<CustomSelect
												label="Account Role"
												value={field.value}
												onChange={field.onChange}
												options={[
													"Admin",
													"Manager",
													"Editor",
												]}
												placeholder="Select a role"
											/>
										)}
									/>
									{errors.role && (
										<p className="text-red-400 text-xs italic">
											{errors.role.message}
										</p>
									)}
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
									<span className="relative z-10 font-bold uppercase tracking-widest text-sm group-hover:text-[#DBD6AC] transition-colors duration-500">
										{isPending
											? "Creating..."
											: "Create User Account"}
									</span>
								</button>
								<p className="text-center mt-4 text-[11px] opacity-40 font-medium">
									The user will be notified via email once
									their account is active.
								</p>
							</div>
						</form>
					</motion.div>
				</div>
			)}
		</AnimatePresence>
	);
};

export default AddUserModal;
