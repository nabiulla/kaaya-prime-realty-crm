"use client";

import { useRef, useEffect } from "react";
import {
	X,
	Image as ImageIcon,
	Type,
	AlignLeft,
	UploadCloud,
	FileText,
} from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { Report } from "../data/MOCK_REPORTS";

const schema = z.object({
	title: z.string().min(1, "Title is required"),
	description: z
		.string()
		.min(10, "Description must be at least 10 characters"),
	status: z.enum(["Published", "Draft", "Archived"]),

	image: z
		.union([z.instanceof(File), z.string()])
		.refine((val) => val, "A cover image is required"),

	reportFile: z
		.union([z.instanceof(File), z.string()])
		.refine((val) => val, "Document file is required"),
});

type FormData = z.infer<typeof schema>;

interface UpdateReportModalProps {
	isOpen: boolean;
	onClose: () => void;
	report: Report;
}

const UpdateReportModal = ({
	isOpen,
	onClose,
	report,
}: UpdateReportModalProps) => {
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
	});

	// Populate form when report data changes or modal opens
	useEffect(() => {
		if (isOpen && report) {
			reset({
				title: report.title,
				description: report.description,
				status: report.status,
				image: report.image,
				reportFile: report.fileUrl,
			});
		}
	}, [isOpen, report, reset]);

	const selectedImage = useWatch({
		control,
		name: "image",
	}) as File | string | undefined;

	const selectedDoc = useWatch({
		control,
		name: "reportFile",
	}) as File | string | undefined;

	const selectedStatus = useWatch({
		control,
		name: "status",
	});

	const getPreview = (file?: File | string) => {
		if (!file) return "";
		if (file instanceof File) return URL.createObjectURL(file);
		return file;
	};

	const getFileName = (file?: File | string) => {
		if (!file) return "No document selected";
		if (file instanceof File) return file.name;
		if (typeof file === "string") return file.split("/").pop();
		return "Existing Document";
	};

	const onSubmit = (data: FormData) => {
		console.log("Updating Report Asset:", data);
		onClose();
	};

	if (!isOpen) return null;

	const statusOptions = ["Draft", "Published", "Archived"] as const;

	return (
		<div className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-8 bg-[#2F4F4D]/95 backdrop-blur-sm font-cormorant text-[#DBD6AC]">
			<div className="bg-[#2F4F4D] border border-[#DBD6AC]/20 w-full max-w-4xl max-h-[92vh] overflow-hidden relative shadow-2xl flex flex-col">
				{/* Header */}
				<div className="p-6 border-b border-[#DBD6AC]/10 flex justify-between items-center bg-[#DBD6AC] text-[#2F4F4D]">
					<h2 className="text-xl font-bold uppercase tracking-[0.3em]">
						Update Report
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
					<div className="space-y-2">
						<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
							<Type size={12} /> Title
						</label>
						<input
							{...register("title")}
							className="w-full bg-transparent border-b border-[#DBD6AC]/20 py-2 text-[#DBD6AC] outline-none focus:border-[#DBD6AC] transition-colors uppercase tracking-widest text-sm"
						/>
						{errors.title && (
							<p className="text-red-400 text-[10px] uppercase">
								{errors.title.message}
							</p>
						)}
					</div>

					<div className="grid grid-cols-1 gap-10">
						{/* Image Section */}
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
							<div className="relative h-62 group overflow-hidden border border-[#DBD6AC]/30">
								{selectedImage && (
									<Image
										src={getPreview(selectedImage)}
										alt="Preview"
										fill
										className="object-cover transition-transform duration-700 group-hover:scale-110"
									/>
								)}
								<div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
									<button
										type="button"
										onClick={() =>
											imgInputRef.current?.click()
										}
										className="bg-[#DBD6AC] text-[#2F4F4D] p-3 rounded-full hover:scale-110 transition-transform cursor-pointer"
									>
										<UploadCloud size={18} />
									</button>
								</div>
							</div>
						</div>

						{/* Description Section */}
						<div className="space-y-4">
							<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
								<AlignLeft size={12} /> Description
							</label>
							<textarea
								{...register("description")}
								className="w-full h-34 bg-[#DBD6AC]/5 border border-[#DBD6AC]/20 p-4 text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40 transition-colors text-sm font-sans italic resize-y leading-relaxed"
							/>
							{errors.description && (
								<p className="text-red-400 text-[10px] uppercase">
									{errors.description.message}
								</p>
							)}
						</div>
					</div>

					{/* Document Upload Section */}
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
						<div className="w-full bg-[#DBD6AC]/5 border border-[#DBD6AC]/20 py-4 px-6 flex flex-col md:flex-row items-center justify-between gap-2 group">
							<div className="flex items-center gap-4 overflow-hidden">
								<FileText
									size={20}
									className="text-[#DBD6AC]"
								/>
								<span className="text-xs font-mono tracking-wider truncate">
									{getFileName(selectedDoc)}
								</span>
							</div>
							<button
								type="button"
								onClick={() => docInputRef.current?.click()}
								className="text-[10px] uppercase font-bold tracking-widest text-[#2F4F4D] bg-[#DBD6AC] px-4 py-1 hover:bg-white transition-colors cursor-pointer"
							>
								Replace File
							</button>
						</div>
					</div>

					{/* Inline Status Buttons */}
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
						className="w-full bg-[#DBD6AC] text-[#2F4F4D] py-5 text-[11px] uppercase font-bold tracking-[0.6em] hover:bg-white transition-all duration-700 shadow-2xl cursor-pointer"
					>
						Save Changes
					</button>
				</form>
			</div>
		</div>
	);
};

export default UpdateReportModal;
