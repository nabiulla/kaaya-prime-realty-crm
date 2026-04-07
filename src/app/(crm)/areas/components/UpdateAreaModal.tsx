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
import { useUpdateArea } from "@/queries/areas.query";
import { UpdateAreaPayload } from "@/api/areas.api";

const schema = z.object({
	_id: z.string(),
	name: z.string().min(1, "Area name is required"),
	description: z.string().min(10, "Content must be at least 10 characters"),
	image: z
		.union([z.instanceof(File), z.string()])
		.nullable()
		.refine((val) => val !== null, "A feature image is required"),
	metaTitle: z.string().min(1, "Meta title is required"),
	metaDescription: z.string().min(1, "Meta description is required"),
});

type FormData = {
	_id: string;
	name: string;
	description: string;
	image: File | string | null;
	metaTitle: string;
	metaDescription: string;
};

interface UpdateAreaModalProps {
	isOpen: boolean;
	onClose: () => void;
	areaId?: string;
	initialData: FormData | null;
}

const UpdateAreaModal = ({
	isOpen,
	onClose,
	areaId,
	initialData,
}: UpdateAreaModalProps) => {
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
	});

	const updateAreaMutation = useUpdateArea();

	const selectedImage = useWatch({ control, name: "image" });

	const previewUrl =
		selectedImage instanceof File
			? URL.createObjectURL(selectedImage)
			: typeof selectedImage === "string"
				? selectedImage
				: null;

	useEffect(() => {
		if (isOpen && initialData) {
			reset(initialData);
		}
	}, [isOpen, initialData, reset]);

	if (!isOpen) return null;

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files?.[0]) {
			setValue("image", e.target.files[0], { shouldValidate: true });
		}
	};

	const onSubmit = (data: FormData) => {
		if (!initialData || !areaId) return;

		const payload: UpdateAreaPayload = {
			name: data.name,
			description: data.description,
			metaTitle: data.metaTitle,
			metaDescription: data.metaDescription,
		};

		if (data.image instanceof File) {
			payload.imageFile = data.image;
		}

		// Pass the area ID from initialData directly
		updateAreaMutation.mutate(
			{
				id: areaId,
				payload,
			},
			{
				onSuccess: () => onClose(),
				onError: (err) => console.error("Update failed:", err),
			},
		);
	};

	return (
		<div className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-8 bg-[#2F4F4D]/95 backdrop-blur-sm font-cormorant text-[#DBD6AC]">
			<div className="bg-[#2F4F4D] border border-[#DBD6AC]/20 w-full max-w-3xl max-h-[92vh] overflow-hidden relative shadow-2xl flex flex-col">
				{/* --- HEADER --- */}
				<div className="p-6 border-b border-[#DBD6AC]/10 flex justify-between items-center bg-[#DBD6AC] text-[#2F4F4D]">
					<div className="flex items-center gap-3">
						<h2 className="text-xl font-bold uppercase tracking-[0.25em]">
							Update Area
						</h2>
					</div>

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
					{/* Identification Section */}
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

					{/* Image Update Area */}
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

						{previewUrl ? (
							<div className="group relative w-full h-100 border border-[#DBD6AC]/20 overflow-hidden bg-black/40">
								<Image
									src={previewUrl}
									alt="Area Preview"
									fill
									className="object-cover opacity-60 group-hover:opacity-80 transition-opacity"
								/>
								<div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
									<button
										type="button"
										onClick={() =>
											fileInputRef.current?.click()
										}
										className="bg-[#DBD6AC] text-[#2F4F4D] px-4 py-2 text-[10px] uppercase font-bold tracking-widest hover:bg-white transition-colors flex items-center gap-2 cursor-pointer"
									>
										<UploadCloud size={14} /> Change
									</button>
									<button
										type="button"
										onClick={() => {
											setValue("image", null, {
												shouldValidate: true,
											});
										}}
										className="bg-red-500/80 text-white px-4 py-2 text-[10px] uppercase font-bold tracking-widest hover:bg-red-500 transition-colors flex items-center gap-2 cursor-pointer"
									>
										<Trash2 size={14} /> Remove
									</button>
								</div>
							</div>
						) : (
							<div
								onClick={() => fileInputRef.current?.click()}
								className="border border-dashed border-[#DBD6AC]/20 bg-[#DBD6AC]/5 h-24 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-[#DBD6AC]/10 transition-all"
							>
								<UploadCloud
									className="text-[#DBD6AC]/30"
									size={32}
								/>
								<span className="text-[10px] uppercase tracking-[0.4em] font-bold">
									Upload New Image
								</span>
							</div>
						)}
						{errors.image && (
							<p className="text-red-400 text-[10px] uppercase tracking-tighter">
								{errors.image.message}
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
								SEO
							</h3>
						</div>

						<div className="space-y-4">
							<div className="space-y-1">
								<label className="text-[9px] uppercase opacity-40 font-sans font-bold italic">
									Meta Title
								</label>
								<input
									{...register("metaTitle")}
									className="w-full bg-transparent border-b border-[#DBD6AC]/10 py-1 text-xs text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40 transition-colors"
								/>
							</div>

							<div className="space-y-1">
								<label className="text-[9px] uppercase opacity-40 font-sans font-bold italic">
									Meta Description
								</label>
								<textarea
									{...register("metaDescription")}
									rows={2}
									className="w-full bg-transparent border-b border-[#DBD6AC]/10 py-1 text-xs text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40 transition-colors resize-y font-sans"
								/>
							</div>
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

export default UpdateAreaModal;
