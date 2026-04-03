"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, Mail, ArrowRight, Loader2 } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { toast } from "sonner";
import ForgotPasswordModal from "./components/ForgotPasswordModal";

export default function LoginPage() {
	const router = useRouter();

	const login = useAuthStore((s) => s.login);
	const user = useAuthStore((s) => s.user);

	const [isLoading, setIsLoading] = useState(false);
	const [showPassword, setShowPassword] = useState(false);
	const [showForgot, setShowForgot] = useState(false);
	const [formData, setFormData] = useState({ email: "", password: "" });

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);

		const success = await login(formData.email, formData.password);

		setIsLoading(false);

		if (success) {
			toast.success("Access Granted", {
				description: "Welcome back to the Kaaya Prime Terminal.",
			});
			router.push("/dashboard");
		} else {
			toast.error("Authorization Failed", {
				description: "Please verify your credentials and try again.",
			});
		}
	};

	useEffect(() => {
		if (user) router.replace("/dashboard");
	}, [user, router]);

	return (
		<main className="min-h-screen bg-[#2F4F4D] flex items-center justify-center p-6 relative overflow-hidden">
			{/* Ambient Background Accents */}
			<div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#DBD6AC]/5 blur-[120px] rounded-full" />
			<div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-[#DBD6AC]/10 blur-[100px] rounded-full" />

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, ease: "easeOut" }}
				className="w-full max-w-110 z-10"
			>
				{/* Logo Section */}
				<div className="flex flex-col items-center text-center">
					<div className="relative w-36 md:w-44 h-36 md:h-44">
						<Image
							src="/logo.png"
							alt="Kaaya Prime Logo"
							fill
							className="object-contain"
							priority
						/>
					</div>
				</div>

				{/* Form Header Title */}
				<div className="text-center mb-8">
					<h1 className="font-cormorant text-3xl md:text-4xl font-light italic text-[#DBD6AC]">
						Login
					</h1>
					<div className="flex items-center justify-center gap-3 mt-2">
						<span className="h-px w-8 bg-[#DBD6AC]/20" />
						<p className="text-[#DBD6AC]/40 text-[10px] uppercase tracking-[0.3em] font-light">
							Secure Terminal Access
						</p>
						<span className="h-px w-8 bg-[#DBD6AC]/20" />
					</div>
				</div>

				{/* Login Card */}
				<div className="bg-white/3 backdrop-blur-xl border border-[#DBD6AC]/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
					{/* Subtle Internal Glow */}
					<div className="absolute -top-24 -right-24 w-48 h-48 bg-[#DBD6AC]/5 blur-3xl rounded-full transition-opacity group-hover:opacity-100 opacity-50" />

					<form
						onSubmit={handleLogin}
						className="space-y-6 relative z-10"
					>
						{/* Email Field */}
						<div className="space-y-2">
							<label className="text-[10px] uppercase tracking-[0.2em] text-[#DBD6AC]/60 ml-1">
								Email Address
							</label>
							<div className="relative group/input">
								<Mail
									className="absolute left-4 top-1/2 -translate-y-1/2 text-[#DBD6AC]/30 group-focus-within/input:text-[#DBD6AC] transition-colors"
									size={18}
								/>
								<input
									type="email"
									required
									className="w-full bg-black/20 border border-[#DBD6AC]/10 rounded-xl py-4 pl-12 pr-4 text-[#DBD6AC] placeholder:text-[#DBD6AC]/20 outline-none focus:border-[#DBD6AC]/40 transition-all text-sm"
									placeholder="name@kaayaprime.com"
									onChange={(e) =>
										setFormData({
											...formData,
											email: e.target.value,
										})
									}
								/>
							</div>
						</div>

						{/* Password Field */}
						<div className="space-y-2">
							<div className="flex justify-between items-center ml-1">
								<label className="text-[10px] uppercase tracking-[0.2em] text-[#DBD6AC]/60">
									Password
								</label>
								<button
									type="button"
									onClick={() => setShowForgot(true)}
									className="text-[10px] uppercase tracking-widest text-[#DBD6AC]/40 hover:text-[#DBD6AC] transition-colors cursor-pointer"
								>
									Forgot?
								</button>
							</div>
							<div className="relative group/input">
								<Lock
									className="absolute left-4 top-1/2 -translate-y-1/2 text-[#DBD6AC]/30 group-focus-within/input:text-[#DBD6AC] transition-colors"
									size={18}
								/>
								<input
									type={showPassword ? "text" : "password"}
									required
									className="w-full bg-black/20 border border-[#DBD6AC]/10 rounded-xl py-4 pl-12 pr-12 text-[#DBD6AC] placeholder:text-[#DBD6AC]/20 outline-none focus:border-[#DBD6AC]/40 transition-all text-sm"
									placeholder="••••••••"
									onChange={(e) =>
										setFormData({
											...formData,
											password: e.target.value,
										})
									}
								/>
								<button
									type="button"
									onClick={() =>
										setShowPassword(!showPassword)
									}
									className="absolute right-4 top-1/2 -translate-y-1/2 text-[#DBD6AC]/30 hover:text-[#DBD6AC] transition-colors cursor-pointer"
								>
									{showPassword ? (
										<EyeOff size={18} />
									) : (
										<Eye size={18} />
									)}
								</button>
							</div>
						</div>

						{/* Submit Button */}
						<button
							type="submit"
							disabled={isLoading}
							className="w-full bg-[#DBD6AC] text-[#2F4F4D] rounded-xl py-4 font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70 disabled:hover:scale-100 shadow-xl shadow-black/20 cursor-pointer"
						>
							{isLoading ? (
								<Loader2 className="animate-spin" size={20} />
							) : (
								<>
									Authorize Access
									<ArrowRight size={18} />
								</>
							)}
						</button>
					</form>
				</div>

				{/* Footer */}
				<p className="text-center mt-4 md:mt-8 text-[#DBD6AC]/30 text-[11px] tracking-wide font-light">
					<br />© 2026 KAAYA PRIME REALTY LLC.
				</p>
			</motion.div>

			<ForgotPasswordModal
				isOpen={showForgot}
				onClose={() => setShowForgot(false)}
			/>
		</main>
	);
}
