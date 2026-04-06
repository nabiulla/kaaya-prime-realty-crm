"use client";

import { useEffect, useState } from "react";
import { X, Mail, Lock, ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPassword, resetPassword } from "@/api/auth.api";
import { toast } from "sonner";

const forgotSchema = z
	.object({
		email: z.string().email("Please enter a valid email address"),
		otp: z.string().length(6, "OTP must be 6 digits"),
		password: z
			.string()
			.min(8, "Password must be at least 8 characters")
			.regex(/[A-Z]/, "Must include at least one uppercase letter")
			.regex(/[a-z]/, "Must include at least one lowercase letter")
			.regex(/[0-9]/, "Must include at least one number")
			.regex(
				/[^A-Za-z0-9]/,
				"Must include at least one special character",
			),
		confirmPassword: z.string(),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords do not match",
		path: ["confirmPassword"],
	});

type ForgotForm = z.infer<typeof forgotSchema>;

interface Props {
	isOpen: boolean;
	onClose: () => void;
}

const ForgotPasswordModal = ({ isOpen, onClose }: Props) => {
	const [step, setStep] = useState<"email" | "otp" | "password">("email");
	const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
	const [isSending, setIsSending] = useState(false);
	const [isVerifying, setIsVerifying] = useState(false);
	const [isResetting, setIsResetting] = useState(false);
	const [timer, setTimer] = useState(30);
	const [canResend, setCanResend] = useState(false);
	const [devOtp, setDevOtp] = useState<string | null>(null);

	const {
		register,
		handleSubmit,
		formState: { errors },
		trigger,
		setValue,
		reset,
		watch,
	} = useForm<ForgotForm>({
		resolver: zodResolver(forgotSchema),
		mode: "onChange",
		reValidateMode: "onChange",
	});

	const email = watch("email");

	useEffect(() => {
		if (step !== "otp") return;

		const interval = setInterval(() => {
			setTimer((prev) => {
				if (prev <= 1) {
					clearInterval(interval);
					setCanResend(true);
					return 0;
				}
				return prev - 1;
			});
		}, 1000);

		return () => clearInterval(interval);
	}, [step]);

	const handleOtpChange = (value: string, index: number) => {
		if (!/^\d*$/.test(value)) return;

		const newOtp = [...otpDigits];
		newOtp[index] = value.slice(-1);
		setOtpDigits(newOtp);

		const otp = newOtp.join("");
		setValue("otp", otp, { shouldValidate: true });

		if (value && index < 5) {
			document.getElementById(`otp-${index + 1}`)?.focus();
		}
	};

	const handleOtpKeyDown = (
		e: React.KeyboardEvent<HTMLInputElement>,
		index: number,
	) => {
		if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
			document.getElementById(`otp-${index - 1}`)?.focus();
		}
	};

	const handleSendOtp = async () => {
		const valid = await trigger("email");
		if (!valid) return;

		setIsSending(true);

		try {
			const res = await forgotPassword({ email });

			toast.success(res.message || "OTP sent successfully");

			if (res?.data?.otp) {
				setDevOtp(res.data.otp);

				const digits = res.data.otp.split("");
				setOtpDigits(digits);
				setValue("otp", res.data.otp);
			}

			setStep("otp");
			setTimer(30);
			setCanResend(false);
		} catch {
			toast.error("Failed to send OTP");
		} finally {
			setIsSending(false);
		}
	};

	const handleVerifyOtp = async () => {
		const otp = otpDigits.join("");

		setValue("otp", otp);

		const valid = await trigger("otp");
		if (!valid) return;

		setStep("password");
	};

	const handleResetPassword = handleSubmit(async (values) => {
		setIsResetting(true);

		try {
			await resetPassword({
				email: values.email,
				otp: values.otp,
				password: values.password,
			});

			toast.success("Password reset successfully");

			handleClose();
		} catch (error) {
			toast.error("Invalid OTP or reset failed");
			console.log(error);
		} finally {
			setIsResetting(false);
		}
	});

	const handleClose = () => {
		reset();
		setDevOtp(null);
		setStep("email");
		setOtpDigits(["", "", "", "", "", ""]);
		setTimer(30);
		setCanResend(false);
		setIsSending(false);
		setIsVerifying(false);
		setIsResetting(false);

		onClose();
	};

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-200 flex items-center justify-center bg-[#1a2e2d]/80 backdrop-blur-md p-4">
			<div className="border border-[#DBD6AC]/20 w-full max-w-md p-8 relative shadow-2xl">
				<button
					onClick={handleClose}
					className="absolute top-5 right-5 text-[#DBD6AC]/50 hover:text-[#DBD6AC] cursor-pointer"
				>
					<X size={18} />
				</button>

				<h2 className="text-xl font-bold text-[#DBD6AC] mb-6 uppercase tracking-wider">
					Forgot Password
				</h2>

				{/* STEP 1 — EMAIL */}
				{step === "email" && (
					<div className="space-y-5">
						<div className="relative">
							<Mail
								size={16}
								className="absolute left-3 top-1/2 -translate-y-1/2 text-[#DBD6AC]/40"
							/>
							<input
								type="email"
								placeholder="Enter your email"
								{...register("email")}
								className="w-full pl-10 py-3 bg-transparent border border-[#DBD6AC]/20 text-[#DBD6AC] outline-none"
							/>
						</div>

						{errors.email && (
							<p className="text-red-400 text-xs">
								{errors.email.message}
							</p>
						)}

						<button
							onClick={handleSendOtp}
							disabled={isSending}
							className="w-full py-3 bg-[#DBD6AC] text-[#2F4F4D] font-bold flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
						>
							{isSending ? "Sending..." : "Send OTP"}
							<ArrowRight size={16} />
						</button>
					</div>
				)}

				{/* STEP 2 — OTP */}
				{step === "otp" && (
					<div className="space-y-6">
						<p className="text-[#DBD6AC]/60 text-sm text-center">
							Enter the 6-digit code sent to your email
						</p>

						{/* OTP BOXES */}
						<div className="flex justify-between gap-2">
							{otpDigits.map((digit, index) => (
								<input
									key={index}
									id={`otp-${index}`}
									type="text"
									maxLength={1}
									value={digit}
									onChange={(e) =>
										handleOtpChange(e.target.value, index)
									}
									onKeyDown={(e) =>
										handleOtpKeyDown(e, index)
									}
									className="w-12 h-14 text-center text-lg bg-transparent border border-[#DBD6AC]/20 text-[#DBD6AC] outline-none focus:border-[#DBD6AC] transition-all"
								/>
							))}
						</div>

						{errors.otp && (
							<p className="text-red-400 text-xs text-center">
								{errors.otp.message}
							</p>
						)}

						{/* RESEND */}
						<div className="text-center text-xs text-[#DBD6AC]/40">
							{canResend ? (
								<button
									onClick={() => {
										setOtpDigits(["", "", "", "", "", ""]);
										setTimer(30);
										setCanResend(false);
									}}
									className="hover:text-[#DBD6AC] transition-colors  cursor-pointer"
								>
									Resend OTP
								</button>
							) : (
								<span>Resend in {timer}s</span>
							)}
						</div>

						<button
							onClick={handleVerifyOtp}
							disabled={isVerifying}
							className="w-full py-3 bg-[#DBD6AC] text-[#2F4F4D] font-bold disabled:opacity-70  cursor-pointer"
						>
							{isVerifying ? "Verifying..." : "Verify OTP"}
						</button>
					</div>
				)}

				{/* STEP 3 — NEW PASSWORD */}
				{step === "password" && (
					<div className="space-y-4">
						<div className="relative">
							<Lock
								size={16}
								className="absolute left-3 top-1/2 -translate-y-1/2 text-[#DBD6AC]/40"
							/>
							<input
								type="password"
								placeholder="New Password"
								{...register("password")}
								className="w-full pl-10 py-3 bg-transparent border border-[#DBD6AC]/20 text-[#DBD6AC]"
							/>

							{errors.password && (
								<p className="text-red-400 text-xs mt-1">
									{errors.password.message}
								</p>
							)}
						</div>

						<input
							type="password"
							placeholder="Confirm Password"
							{...register("confirmPassword")}
							className="w-full py-3 px-3 bg-transparent border border-[#DBD6AC]/20 text-[#DBD6AC]"
						/>

						{errors.confirmPassword && (
							<p className="text-red-400 text-xs">
								{errors.confirmPassword.message}
							</p>
						)}

						<button
							onClick={handleResetPassword}
							disabled={isResetting}
							className="w-full py-3 bg-[#DBD6AC] text-[#2F4F4D] font-bold disabled:opacity-70  cursor-pointer"
						>
							{isResetting ? "Resetting..." : "Reset Password"}
						</button>
					</div>
				)}
			</div>
		</div>
	);
};

export default ForgotPasswordModal;
