"use client";

import { useRef } from "react";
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

import { useForm, Controller, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useCreateOpportunity, useOpportunityAreas } from "@/queries/opportunities.query";

const schema = z.object({
	title: z.string().min(1, "Title is required"),
	description: z.string().min(1, "Description is required"),
	location: z.string().min(1, "Location is required"),
	status: z.string().min(1, "Status is required"),
	images: z
		.array(z.instanceof(File))
		.min(1, "At least one image is required"),
});

type FormData = z.infer<typeof schema>;

interface AddOpportunityModalProps {
	isOpen: boolean;
	onClose: () => void;
}

const AddOpportunityModal = ({ isOpen, onClose }: AddOpportunityModalProps) => {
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
			images: [],
		},
	});

	const { data: areas, isLoading: isAreasLoading } = useOpportunityAreas();
	const createMutation = useCreateOpportunity();

	const images =
		useWatch({
			control,
			name: "images",
		}) || [];

	if (!isOpen) return null;

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files) {
			const newFiles = Array.from(e.target.files);
			setValue("images", [...images, ...newFiles], {
				shouldValidate: true,
			});
		}
	};

	const getPreview = (file: File) => URL.createObjectURL(file);

	const removeImage = (index: number) => {
		setValue(
			"images",
			images.filter((_, i) => i !== index),
			{ shouldValidate: true },
		);
	};

	const handleClose = () => {
		reset();
		onClose();
	};

	const onSubmit = (data: FormData) => {
		createMutation.mutate(
			{
				title: data.title,
				description: data.description,
				location: data.location,
				status: data.status.toUpperCase().replace(" ", "_") as
					| "ACTIVE"
					| "UPCOMING"
					| "SOLD OUT"
					| "UNDER REVIEW",
				images: data.images,
			},
			{
				onSuccess: () => {
					handleClose();
				},
			},
		);
	};

	return (
		<div className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-8 bg-[#2F4F4D]/90 backdrop-blur-md font-cormorant text-[#DBD6AC]">
			<div className="bg-[#2F4F4D] border border-[#DBD6AC]/30 w-full max-w-2xl max-h-[90vh] overflow-hidden relative shadow-2xl flex flex-col">
				{/* Header */}
				<div className="p-6 border-b border-[#DBD6AC]/20 flex justify-between items-center bg-[#DBD6AC] text-[#2F4F4D]">
					<div>
						<h2 className="text-xl font-bold uppercase tracking-[0.2em]">
							New Opportunity
						</h2>
						<p className="text-[10px] uppercase tracking-widest opacity-70 font-sans font-bold">
							Register a new architectural asset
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
							placeholder="e.g. The Sapphire Grand Residences"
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
										value={field.value}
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

						{/* Radix UI Select - Market Status */}
						<div className="space-y-2">
							<Controller
								control={control}
								name="status"
								render={({ field }) => (
									<CustomSelect
										label="Market Status"
										value={field.value}
										onChange={field.onChange}
										options={[
											"Active",
											"Upcoming",
											"Under Review",
											"Sold Out",
										]}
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
							rows={6}
							className="w-full bg-[#DBD6AC]/5 border border-[#DBD6AC]/20 p-4 text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/50 transition-colors text-sm font-sans italic resize-y"
						/>
						{errors.description && (
							<p className="text-red-400 text-xs">
								{errors.description.message}
							</p>
						)}
					</div>

					{/* Upload Section */}
					<div className="space-y-4">
						<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
							<ImageIcon size={12} /> Visual Gallery
						</label>
						<input
							type="file"
							multiple
							accept="image/*"
							ref={fileInputRef}
							onChange={handleFileChange}
							className="hidden"
						/>
						<div
							onClick={() => fileInputRef.current?.click()}
							className="border-2 border-dashed border-[#DBD6AC]/20 bg-[#DBD6AC]/5 p-8 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-[#DBD6AC]/50 transition-all group"
						>
							<UploadCloud
								className="text-[#DBD6AC]/40 group-hover:text-[#DBD6AC] transition-colors"
								size={32}
							/>
							<p className="text-[10px] uppercase tracking-widest font-bold">
								Click to upload assets
							</p>
						</div>

						<div className="space-y-2">
							{images.map((file, index) => (
								<div
									key={index}
									className="flex items-center justify-between bg-[#DBD6AC]/10 p-3 border border-[#DBD6AC]/10"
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
											{file.name}
										</span>
									</div>
									<button
										type="button"
										onClick={() => removeImage(index)}
										className="text-[#DBD6AC]/30 hover:text-red-400 transition-colors cursor-pointer"
									>
										<Trash2 size={14} />
									</button>
								</div>
							))}
							{errors.images && (
								<p className="text-red-400 text-xs">
									{errors.images.message as string}
								</p>
							)}
						</div>
					</div>

					<div className="pt-6">
						<button
							type="submit"
							disabled={createMutation.isPending}
							className="w-full bg-[#DBD6AC] text-[#2F4F4D] py-4 text-[11px] uppercase font-bold tracking-[0.5em] hover:bg-white transition-all duration-500 shadow-2xl cursor-pointer disabled:opacity-50"
						>
							{createMutation.isPending
								? "Publishing..."
								: "Publish Opportunity"}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default AddOpportunityModal;
