"use client";

import { useRef, useEffect } from "react";
import {
	X,
	Image as ImageIcon,
	Type,
	AlignLeft,
	Trash2,
	UploadCloud,
	Search,
} from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useCreateArea } from "@/queries/areas.query";

const schema = z.object({
	name: z.string().min(1, "Area name is required"),
	description: z.string().min(10, "Content must be at least 10 characters"),
	imageFile: z
		.instanceof(File)
		.nullable()
		.refine((file) => file !== null, "A feature image is required"),
	metaTitle: z.string().min(1, "Meta title is required"),
	metaDescription: z.string().min(1, "Meta description is required"),
});

type FormData = {
	name: string;
	description: string;
	imageFile: File | null;
	metaTitle: string;
	metaDescription: string;
};

interface AddAreaModalProps {
	isOpen: boolean;
	onClose: () => void;
}

const AddAreaModal = ({ isOpen, onClose }: AddAreaModalProps) => {
	const fileInputRef = useRef<HTMLInputElement>(null);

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
			name: "",
			description: "",
			metaTitle: "",
			metaDescription: "",
			imageFile: null,
		},
	});

	const createAreaMutation = useCreateArea();

	// Reset form when modal closes
	useEffect(() => {
		if (!isOpen) reset();
	}, [isOpen, reset]);

	const selectedImage = useWatch({ control, name: "imageFile" });

	if (!isOpen) return null;

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files?.[0]) {
			setValue("imageFile", e.target.files[0], { shouldValidate: true });
		}
	};

	const getPreview = (file: File) => URL.createObjectURL(file);

	const onSubmit = async (data: FormData) => {
		if (!data.imageFile) return;

		try {
			await createAreaMutation.mutateAsync({
				name: data.name,
				description: data.description,
				imageFile: data.imageFile,
				metaTitle: data.metaTitle,
				metaDescription: data.metaDescription,
				opportunities: [],
			});
			reset();
			onClose();
		} catch (error) {
			console.error("Failed to create area:", error);
		}
	};

	return (
		<div className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-8 bg-[#2F4F4D]/95 backdrop-blur-sm font-cormorant text-[#DBD6AC]">
			<div className="bg-[#2F4F4D] border border-[#DBD6AC]/20 w-full max-w-3xl max-h-[92vh] overflow-hidden relative shadow-2xl flex flex-col">
				{/* --- HEADER --- */}
				<div className="p-6 border-b border-[#DBD6AC]/10 flex justify-between items-center bg-[#DBD6AC] text-[#2F4F4D]">
					<h2 className="text-xl font-bold uppercase tracking-[0.25em]">
						Add New Area
					</h2>

					<button
						onClick={onClose}
						className="hover:rotate-90 transition-transform duration-500 p-2 cursor-pointer"
					>
						<X size={20} />
					</button>
				</div>

				{/* --- FORM BODY --- */}
				<form
					onSubmit={handleSubmit(onSubmit)}
					className="p-8 overflow-y-auto custom-scrollbar space-y-10"
				>
					{/* Identification Section - Now Single Column for Name */}
					<div className="space-y-2">
						<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
							<Type size={12} /> Area Name
						</label>
						<input
							{...register("name")}
							placeholder="e.g. Palm Jumeirah"
							className="w-full bg-transparent border-b border-[#DBD6AC]/20 py-2 text-[#DBD6AC] outline-none focus:border-[#DBD6AC] transition-colors uppercase tracking-widest text-sm"
						/>
						{errors.name && (
							<p className="text-red-400 text-[10px] uppercase tracking-tighter">
								{errors.name.message}
							</p>
						)}
					</div>

					{/* Image Upload Area */}
					<div className="space-y-3">
						<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
							<ImageIcon size={12} /> Image
						</label>
						<input
							type="file"
							accept="image/*"
							ref={fileInputRef}
							onChange={handleFileChange}
							className="hidden"
						/>

						{!selectedImage ? (
							<div
								onClick={() => fileInputRef.current?.click()}
								className="border border-dashed border-[#DBD6AC]/20 bg-[#DBD6AC]/5 h-24 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-[#DBD6AC]/10 transition-all group"
							>
								<UploadCloud
									className="text-[#DBD6AC]/30 group-hover:text-[#DBD6AC] transition-colors"
									size={32}
								/>
								<span className="text-[10px] uppercase tracking-[0.4em] font-bold">
									Select Hero Image
								</span>
							</div>
						) : (
							<div className="flex items-center justify-between bg-[#DBD6AC]/10 p-4 border border-[#DBD6AC]/20">
								<div className="flex items-center gap-4 overflow-hidden">
									<div className="w-10 h-10 relative shrink-0 overflow-hidden bg-black/20">
										<Image
											src={getPreview(selectedImage)}
											alt={selectedImage.name}
											className="object-cover"
											fill
										/>
									</div>
									<span className="text-xs font-mono truncate max-w-xs">
										{selectedImage.name}
									</span>
								</div>
								<button
									type="button"
									onClick={() =>
										setValue("imageFile", null, {
											shouldValidate: true,
										})
									}
									className="text-red-400 hover:scale-110 transition-transform p-2 cursor-pointer"
								>
									<Trash2 size={16} />
								</button>
							</div>
						)}
						{errors.imageFile && (
							<p className="text-red-400 text-[10px] uppercase tracking-tighter">
								{errors.imageFile.message}
							</p>
						)}
					</div>

					{/* Editorial Content */}
					<div className="space-y-2">
						<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
							<AlignLeft size={12} /> Description
						</label>
						<textarea
							{...register("description")}
							rows={5}
							className="w-full bg-[#DBD6AC]/5 border border-[#DBD6AC]/20 p-4 text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40 transition-colors text-sm font-sans italic resize-y leading-relaxed"
							placeholder="Describe the architectural significance and market value of this area..."
						/>
						{errors.description && (
							<p className="text-red-400 text-[10px] uppercase tracking-tighter">
								{errors.description.message}
							</p>
						)}
					</div>

					{/* SEO / Meta Section */}
					<div className="bg-black/20 p-6 space-y-6">
						<div className="flex items-center gap-2 mb-2">
							<Search size={14} className="text-[#DBD6AC]/60" />
							<h3 className="text-[11px] uppercase font-bold tracking-[0.3em]">
								SEO Optimization
							</h3>
						</div>

						<div className="space-y-4">
							<div className="space-y-1">
								<label className="text-[9px] uppercase opacity-40 font-sans font-bold">
									Meta Title
								</label>
								<input
									{...register("metaTitle")}
									placeholder="Browser Tab Title"
									className={`w-full bg-transparent border-b py-1 text-xs text-[#DBD6AC] outline-none transition-colors ${
										errors.metaTitle
											? "border-red-400"
											: "border-[#DBD6AC]/10 focus:border-[#DBD6AC]/40"
									}`}
								/>
								{errors.metaTitle && (
									<p className="text-red-400 text-[10px] uppercase tracking-tighter">
										{errors.metaTitle.message}
									</p>
								)}
							</div>

							<div className="space-y-1">
								<label className="text-[9px] uppercase opacity-40 font-sans font-bold">
									Meta Description
								</label>
								<textarea
									{...register("metaDescription")}
									rows={2}
									placeholder="Search Engine Snippet..."
									className={`w-full bg-transparent border-b py-1 text-xs text-[#DBD6AC] outline-none transition-colors resize-y font-sans ${
										errors.metaDescription
											? "border-red-400"
											: "border-[#DBD6AC]/10 focus:border-[#DBD6AC]/40"
									}`}
								/>
								{errors.metaDescription && (
									<p className="text-red-400 text-[10px] uppercase tracking-tighter">
										{errors.metaDescription.message}
									</p>
								)}
							</div>
						</div>
					</div>

					<button
						type="submit"
						disabled={createAreaMutation.isPending}
						className="w-full bg-[#DBD6AC] text-[#2F4F4D] py-5 text-[11px] uppercase font-bold tracking-[0.6em] hover:bg-white transition-all duration-700 shadow-2xl cursor-pointer"
					>
						{createAreaMutation.isPending
							? "Publishing..."
							: "Publish Area"}
					</button>
				</form>
			</div>
		</div>
	);
};

export default AddAreaModal;
