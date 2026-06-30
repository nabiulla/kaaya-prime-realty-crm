"use client";

import { useRef, useEffect } from "react";
import {
	X,
	Image as ImageIcon,
	Type,
	AlignLeft,
	UploadCloud,
	FileText,
	Check,
} from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useCreateReport } from "@/queries/reports.query";

const schema = z.object({
	title: z.string().min(1, "Title is required"),
	description: z
		.string()
		.min(10, "Description must be at least 10 characters"),
	type: z.enum(["marketinsights", "annualreport"]),
	status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
	image: z
		.any()
		.refine((file) => file instanceof File, "A cover image is required"),

	reportFile: z
		.any()
		.refine((file) => file instanceof File, "Document file is required"),
});

type FormData = z.infer<typeof schema>;

interface AddReportModalProps {
	isOpen: boolean;
	onClose: () => void;
}

const generateSlug = (text: string) =>
	text
		.toLowerCase()
		.trim()
		.replace(/[^\w\s-]/g, "") // remove special characters
		.replace(/\s+/g, "-") // spaces -> hyphen
		.replace(/-+/g, "-"); // remove duplicate hyphens

const AddReportModal = ({ isOpen, onClose }: AddReportModalProps) => {
	const imgInputRef = useRef<HTMLInputElement>(null);
	const docInputRef = useRef<HTMLInputElement>(null);

	const {
		register,
		handleSubmit,
		control,
		setValue,
		reset,
		formState: { errors },
	} = useForm<FormData>({
		resolver: zodResolver(schema),
		defaultValues: {
			title: "",
			type: "marketinsights",
			description: "",
			status: "DRAFT",
		},
	});

	useEffect(() => {
		if (!isOpen) reset();
	}, [isOpen, reset]);

	const selectedImage = useWatch({ control, name: "image" }) as File | null;
	const selectedType = useWatch({
		control,
		name: "type",
	});
	const selectedStatus = useWatch({ control, name: "status" });
	const selectedDoc = useWatch({
		control,
		name: "reportFile",
	}) as File | null;

	const getPreview = (file: File) => URL.createObjectURL(file);

	const { mutate: createReportMutate, isPending } = useCreateReport();

	const onSubmit = (data: FormData) => {
		const formData = new FormData();

		formData.append("title", data.title);
		formData.append("slug", generateSlug(data.title));
		formData.append("description", data.description);
		formData.append("type", data.type);
		formData.append("status", data.status.toUpperCase());

		formData.append("image", data.image);
		formData.append("file", data.reportFile);

		createReportMutate(formData, {
			onSuccess: () => {
				onClose();
				reset();
			},
		});
	};

	if (!isOpen) return null;

	const typeOptions = [
		{
			value: "marketinsights",
			label: "Market Insights",
		},
		{
			value: "annualreport",
			label: "Annual Report",
		},
	] as const;

	const statusOptions = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;

	return (
		<div className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-8 bg-[#2F4F4D]/95 backdrop-blur-sm font-cormorant text-[#DBD6AC]">
			<div className="bg-[#2F4F4D] border border-[#DBD6AC]/20 w-full max-w-4xl max-h-[92vh] overflow-hidden relative shadow-2xl flex flex-col">
				{/* Header */}
				<div className="p-6 border-b border-[#DBD6AC]/10 flex justify-between items-center bg-[#DBD6AC] text-[#2F4F4D]">
					<h2 className="text-xl font-bold uppercase tracking-[0.3em]">
						New Report
					</h2>
					<button
						onClick={onClose}
						className="hover:rotate-90 transition-transform duration-500 p-2 cursor-pointer"
					>
						<X size={20} />
					</button>
				</div>

				<form
					onSubmit={handleSubmit(onSubmit)}
					className="p-8 md:p-12 overflow-y-auto custom-scrollbar space-y-10 flex-1"
				>
					{/* Title */}
					<div className="grid grid-cols-1 gap-8">
						<div className="md:col-span-2 space-y-2">
							<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
								<Type size={12} /> Title
							</label>
							<input
								{...register("title")}
								placeholder="e.g. Q1 Market Advisory 2026"
								className="w-full bg-transparent border-b border-[#DBD6AC]/20 py-2 text-[#DBD6AC] outline-none focus:border-[#DBD6AC] transition-colors uppercase tracking-widest text-sm"
							/>
							{errors.title && (
								<p className="text-red-400 text-[10px] uppercase">
									{errors.title.message}
								</p>
							)}
						</div>
					</div>

					{/* Image & Description Grid */}
					<div className="grid grid-cols-1 gap-10">
						<div className="space-y-4">
							<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
								<ImageIcon size={12} /> Cover Image
							</label>
							<input
								type="file"
								accept="image/*"
								ref={imgInputRef}
								onChange={(e) =>
									e.target.files?.[0] &&
									setValue("image", e.target.files[0], {
										shouldValidate: true,
									})
								}
								className="hidden"
							/>
							{!selectedImage ? (
								<div className="space-y-2">
									<div
										onClick={() =>
											imgInputRef.current?.click()
										}
										className="border border-dashed border-[#DBD6AC]/20 bg-[#DBD6AC]/5 h-24 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-[#DBD6AC]/10 transition-all group"
									>
										<UploadCloud
											className="text-[#DBD6AC]/30 group-hover:text-[#DBD6AC] transition-colors"
											size={32}
										/>
										<span className="text-[10px] uppercase tracking-[0.4em] font-bold">
											Upload Cover Image
										</span>
									</div>
									{errors.image && (
										<p className="text-red-400 text-[10px] uppercase">
											{errors.image.message?.toString()}
										</p>
									)}
								</div>
							) : (
								<div className="relative h-62 group overflow-hidden border border-[#DBD6AC]/30">
									<Image
										src={getPreview(selectedImage)}
										alt="Preview"
										fill
										className="object-cover transition-transform duration-700 group-hover:scale-110"
									/>
									<div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
										<button
											type="button"
											onClick={() =>
												imgInputRef.current?.click()
											}
											className="bg-[#DBD6AC] text-[#2F4F4D] p-3 rounded-full hover:scale-110 transition-transform cursor-pointer"
										>
											<UploadCloud size={18} />{" "}
										</button>
									</div>
								</div>
							)}
						</div>

						<div className="space-y-4">
							<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
								<AlignLeft size={12} /> Description
							</label>
							<textarea
								{...register("description")}
								rows={3}
								className="w-full h-34 bg-[#DBD6AC]/5 border border-[#DBD6AC]/20 p-4 text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40 transition-colors text-sm font-sans italic resize-y leading-relaxed"
								placeholder="Write a brief overview..."
							/>
							{errors.description && (
								<p className="text-red-400 text-[10px] uppercase">
									{errors.description.message}
								</p>
							)}
						</div>
					</div>

					{/* Updated: Document Upload instead of URL */}
					<div className="space-y-4">
						<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
							<FileText size={12} /> Document (PDF)
						</label>
						<input
							type="file"
							accept=".pdf"
							ref={docInputRef}
							onChange={(e) =>
								e.target.files?.[0] &&
								setValue("reportFile", e.target.files[0], {
									shouldValidate: true,
								})
							}
							className="hidden"
						/>
						<div
							onClick={() => docInputRef.current?.click()}
							className="w-full bg-[#DBD6AC]/5 border border-[#DBD6AC]/20 py-4 px-6 flex items-center justify-between cursor-pointer hover:bg-[#DBD6AC]/10 transition-colors group"
						>
							<div className="flex items-center gap-4">
								<FileText
									size={20}
									className={
										selectedDoc
											? "text-[#DBD6AC]"
											: "text-[#DBD6AC]/30"
									}
								/>
								<span className="text-xs font-mono tracking-wider truncate max-w-md">
									{selectedDoc
										? selectedDoc.name
										: "SELECT REPORT FILE (PDF)..."}
								</span>
							</div>
							{selectedDoc && (
								<Check size={16} className="text-green-400" />
							)}
							{!selectedDoc && (
								<UploadCloud
									size={16}
									className="text-[#DBD6AC]/30 group-hover:text-[#DBD6AC]"
								/>
							)}
						</div>
						{errors.reportFile && (
							<p className="text-red-400 text-[10px] uppercase">
								{errors.reportFile.message?.toString()}
							</p>
						)}
					</div>

					<div className="space-y-4">
						<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40">
							Report Type
						</label>

						<div className="grid grid-cols-3">
							{typeOptions.map((type) => (
								<button
									key={type.value}
									type="button"
									onClick={() => setValue("type", type.value)}
									className={`py-3 text-[10px] uppercase font-bold tracking-[0.2em] border transition-all duration-500 cursor-pointer ${
										selectedType === type.value
											? "bg-[#DBD6AC] text-[#2F4F4D] border-[#DBD6AC]"
											: "bg-transparent text-[#DBD6AC]/40 border-[#DBD6AC]/20 hover:border-[#DBD6AC]/60"
									}`}
								>
									{type.label}
								</button>
							))}
						</div>

						{errors.type && (
							<p className="text-red-400 text-[10px] uppercase">
								{errors.type.message}
							</p>
						)}
					</div>

					{/* Updated: Inline Status Buttons */}
					<div className="space-y-4">
						<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
							Status
						</label>
						<div className="grid grid-cols-3">
							{statusOptions.map((status) => (
								<button
									key={status}
									type="button"
									onClick={() => setValue("status", status)}
									className={`py-3 text-[10px] uppercase font-bold tracking-[0.2em] border transition-all duration-500 cursor-pointer ${
										selectedStatus === status
											? "bg-[#DBD6AC] text-[#2F4F4D] border-[#DBD6AC]"
											: "bg-transparent text-[#DBD6AC]/40 border-[#DBD6AC]/20 hover:border-[#DBD6AC]/60"
									}`}
								>
									{status}
								</button>
							))}
						</div>
					</div>

					<button
						type="submit"
						disabled={isPending}
						className="w-full bg-[#DBD6AC] text-[#2F4F4D] py-5 text-[11px] uppercase font-bold tracking-[0.6em] hover:bg-white transition-all duration-700 shadow-2xl cursor-pointer disabled:opacity-50"
					>
						{isPending ? "Publishing..." : "Publish Report"}
					</button>
				</form>
			</div>
		</div>
	);
};

export default AddReportModal;
