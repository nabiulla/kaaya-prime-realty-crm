"use client";

import { useRef, useEffect, useState } from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	X,
	Image as ImageIcon,
	MapPin,
	Type,
	AlignLeft,
	Trash2,
	UploadCloud,
} from "lucide-react";
import CustomSelect from "@/components/ui/CustomSelect";
import { Opportunity } from "../data/MOCK_OPPORTUNITIES";
import Image from "next/image";
import { useOpportunityAreas, useUpdateOpportunity } from "@/queries/opportunities.query";

const schema = z
	.object({
		title: z.string().min(1, "Title is required"),
		description: z.string().min(1, "Description is required"),
		location: z.string().min(1, "Location is required"),
		status: z.string().min(1, "Status is required"),
		existingImages: z.array(z.string()),
		newImages: z.array(z.instanceof(File)),
	})
	.refine((data) => data.existingImages.length + data.newImages.length > 0, {
		message: "At least one image is required",
		path: ["newImages"],
	});

type FormData = z.infer<typeof schema>;

interface UpdateOpportunityModalProps {
	isOpen: boolean;
	onClose: () => void;
	opportunity: Opportunity | null;
}

const statusOptions = [
	{ label: "Active", value: "ACTIVE" },
	{ label: "Upcoming", value: "UPCOMING" },
	{ label: "Under Review", value: "UNDER REVIEW" },
	{ label: "Sold Out", value: "SOLD OUT" },
];

const UpdateOpportunityModal = ({
	isOpen,
	onClose,
	opportunity,
}: UpdateOpportunityModalProps) => {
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
			title: "",
			description: "",
			location: "",
			status: "",
			existingImages: [],
			newImages: [],
		},

		values: opportunity
			? {
					title: opportunity.title,
					description: opportunity.description,
					location: opportunity.location,
					status: opportunity.status,
					existingImages: opportunity.images,
					newImages: [],
				}
			: undefined,
		resetOptions: {
			keepDirtyValues: false,
			keepErrors: false,
		},
	});

	const { data: areas, isLoading: isAreasLoading } = useOpportunityAreas();
	const updateMutation = useUpdateOpportunity();
	const [deletedImages, setDeletedImages] = useState<string[]>([]);

	useEffect(() => {
		if (opportunity && isOpen) {
			const timer = setTimeout(() => {
				reset({
					title: opportunity.title,
					description: opportunity.description,
					location: opportunity.location,
					status: opportunity.status,
					existingImages: opportunity.images,
					newImages: [],
				});
			}, 0);
			return () => clearTimeout(timer);
		}
	}, [opportunity, isOpen, reset]);

	const existingImages = useWatch({ control, name: "existingImages" }) || [];

	const newImages = useWatch({ control, name: "newImages" }) || [];

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files) {
			const files = Array.from(e.target.files);
			setValue("newImages", [...newImages, ...files]);
		}
	};

	const getPreview = (file: File) => URL.createObjectURL(file);

	const removeExistingImage = (url: string) => {
		setValue(
			"existingImages",
			existingImages.filter((img) => img !== url),
		);
		setDeletedImages((prev) => [...prev, url]);
	};

	const removeNewImage = (index: number) => {
		setValue(
			"newImages",
			newImages.filter((_, i) => i !== index),
		);
	};

	const handleClose = () => {
		reset();
		setDeletedImages([]);
		onClose();
	};

	const onSubmit = (data: FormData) => {
		if (!opportunity) return;

		updateMutation.mutate(
			{
				id: opportunity._id,
				title: data.title,
				description: data.description,
				location: data.location,
				status: data.status as
					| "ACTIVE"
					| "UPCOMING"
					| "UNDER REVIEW"
					| "SOLD OUT",
				images: data.newImages,
				deleteImages: deletedImages,
			},
			{
				onSuccess: () => {
					handleClose();
				},
			},
		);
	};

	if (!isOpen || !opportunity) return null;

	return (
		<div className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-8 bg-[#2F4F4D]/90 backdrop-blur-md font-cormorant text-[#DBD6AC]">
			<div className="bg-[#2F4F4D] border border-[#DBD6AC]/30 w-full max-w-2xl max-h-[90vh] overflow-hidden relative shadow-2xl flex flex-col">
				{/* Header */}
				<div className="p-6 border-b border-[#DBD6AC]/20 flex justify-between items-center bg-[#DBD6AC] text-[#2F4F4D]">
					<div>
						<h2 className="text-xl font-bold uppercase tracking-[0.2em]">
							Update Project
						</h2>
						<p className="text-[10px] uppercase tracking-widest opacity-70 font-sans font-bold">
							Modifying: {opportunity.title}
						</p>
					</div>
					<button
						onClick={handleClose}
						className="hover:rotate-90 transition-transform duration-300 p-2 cursor-pointer"
					>
						<X size={20} />
					</button>
				</div>

				{/* Form Body */}
				<form
					onSubmit={handleSubmit(onSubmit)}
					className="p-8 overflow-y-auto custom-scrollbar space-y-8"
				>
					{/* Title */}
					<div className="space-y-2">
						<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
							<Type size={12} /> Project Title
						</label>
						<input
							{...register("title")}
							type="text"
							className="w-full bg-transparent border-b border-[#DBD6AC]/20 py-2 text-[#DBD6AC] outline-none focus:border-[#DBD6AC] transition-colors uppercase tracking-widest text-sm"
						/>
						{errors.title && (
							<p className="text-red-400 text-xs">
								{errors.title.message}
							</p>
						)}
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						{/* Location */}
						<div className="space-y-2">
							<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
								<MapPin size={12} /> Location
							</label>
							<Controller
								control={control}
								name="location"
								render={({ field }) => (
									<CustomSelect
										placeholder={
											isAreasLoading
												? "Loading..."
												: "Select Location"
										}
										value={field.value || ""}
										onChange={field.onChange}
										options={
											areas?.map((area) => area.name) ||
											[]
										}
									/>
								)}
							/>
							{errors.location && (
								<p className="text-red-400 text-xs">
									{errors.location.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<Controller
								control={control}
								name="status"
								render={({ field }) => (
									<CustomSelect
										label="Market Status"
										value={field.value || ""}
										onChange={field.onChange}
										options={statusOptions.map(
											(opt) => opt.value,
										)}
										placeholder="Select Status"
									/>
								)}
							/>
							{errors.status && (
								<p className="text-red-400 text-xs">
									{errors.status.message}
								</p>
							)}
						</div>
					</div>

					{/* Description */}
					<div className="space-y-2">
						<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
							<AlignLeft size={12} /> Project Description
						</label>
						<textarea
							{...register("description")}
							rows={4}
							className="w-full bg-[#DBD6AC]/5 border border-[#DBD6AC]/20 p-4 text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/50 transition-colors text-sm font-sans italic resize-y"
						/>
						{errors.description && (
							<p className="text-red-400 text-xs">
								{errors.description.message}
							</p>
						)}
					</div>

					{/* Image Management */}
					<div className="space-y-4">
						<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
							<ImageIcon size={12} /> Gallery Management
						</label>

						{/* Existing Images Grid */}
						{existingImages.length > 0 && (
							<div className="grid grid-cols-4 gap-2 mb-4">
								{existingImages.map((url, idx) => (
									<div
										key={idx}
										className="relative aspect-square border border-[#DBD6AC]/20 group"
									>
										<Image
											src={url}
											alt="Project"
											className="object-cover opacity-60"
											fill
										/>
										<button
											type="button"
											onClick={() =>
												removeExistingImage(url)
											}
											className="absolute inset-0 flex items-center justify-center bg-red-900/80 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
										>
											<Trash2 size={16} />
										</button>
									</div>
								))}
							</div>
						)}

						<input
							type="file"
							multiple
							accept="image/*"
							ref={fileInputRef}
							className="hidden"
							onChange={handleFileChange}
						/>

						<div
							onClick={() => fileInputRef.current?.click()}
							className="border-2 border-dashed border-[#DBD6AC]/20 bg-[#DBD6AC]/5 p-6 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[#DBD6AC]/50 transition-all"
						>
							<UploadCloud
								className="text-[#DBD6AC]/40"
								size={24}
							/>
							<p className="text-[9px] uppercase tracking-widest font-bold">
								Add New Assets
							</p>
						</div>

						{/* New Files List */}
						<div className="space-y-1">
							{newImages.map((file, index) => (
								<div
									key={index}
									className="flex items-center justify-between bg-[#DBD6AC]/5 p-2 border border-[#DBD6AC]/10"
								>
									<div className="flex items-center gap-3 overflow-hidden text-[#DBD6AC]">
										<div className="w-10 h-10 relative shrink-0 overflow-hidden bg-black/20">
											<Image
												src={getPreview(file)}
												alt={file.name}
												className="object-cover"
												fill
											/>
										</div>
										<span className="text-[10px] truncate font-mono">
											{file.name} (new)
										</span>
									</div>
									<button
										type="button"
										onClick={() => removeNewImage(index)}
										className="text-[#DBD6AC]/30 hover:text-red-400 transition-colors cursor-pointer"
									>
										<Trash2 size={12} />
									</button>
								</div>
							))}
						</div>

						{errors.newImages && (
							<p className="text-red-400 text-xs">
								{errors.newImages.message}
							</p>
						)}
					</div>

					<div className="pt-4">
						<button
							type="submit"
							disabled={updateMutation.isPending}
							className="w-full bg-[#DBD6AC] text-[#2F4F4D] py-4 text-[11px] uppercase font-bold tracking-[0.5em] hover:bg-white transition-all duration-500 shadow-2xl disabled:opacity-50 cursor-pointer"
						>
							{updateMutation.isPending
								? "Updating..."
								: "Save Changes"}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default UpdateOpportunityModal;
