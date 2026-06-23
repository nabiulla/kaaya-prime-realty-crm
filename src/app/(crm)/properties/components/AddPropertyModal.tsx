"use client";

import { useRef, useState, useEffect } from "react";
import {
	X,
	Image as ImageIcon,
	MapPin,
	Type,
	AlignLeft,
	Trash2,
	UploadCloud,
	Tag,
	ListPlus,
	Plus,
	Video,
	LayoutDashboard,
	ChevronRight,
	ChevronLeft,
	ChevronDown,
} from "lucide-react";
import { useForm, useWatch, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useCreateProperty } from "@/queries/properties.query";

// Sub-component to stabilize object URLs and prevent image flashing
const FilePreviewImage = ({
	file,
	alt,
	className,
}: {
	file: File;
	alt: string;
	className?: string;
}) => {
	const [previewUrl, setPreviewUrl] = useState<string>("");

	useEffect(() => {
		const url = URL.createObjectURL(file);
		// eslint-disable-next-line
		setPreviewUrl(url);
		return () => URL.revokeObjectURL(url);
	}, [file]);

	if (!previewUrl) return null;
	return <Image src={previewUrl} alt={alt} fill className={className} />;
};

// Sub-component to stabilize video URLs
const FilePreviewVideo = ({
	file,
	className,
}: {
	file: File;
	className?: string;
}) => {
	const [previewUrl, setPreviewUrl] = useState<string>("");

	useEffect(() => {
		const url = URL.createObjectURL(file);
		// eslint-disable-next-line
		setPreviewUrl(url);
		return () => URL.revokeObjectURL(url);
	}, [file]);

	if (!previewUrl) return null;
	return <video src={previewUrl} className={className} muted />;
};

// 1. Zod Schema mapped to FullPropertyProfile
const schema = z.object({
	title: z.string().min(1, "Title is required"),
	price: z.string().min(1, "Price is required"),
	status: z
		.string()
		.min(1, "Status is required")
		.refine(
			(val) => ["For Rent", "For Buy"].includes(val),
			"Invalid status",
		),
	type: z
		.string()
		.min(1, "Type is required")
		.refine(
			(val) =>
				["Apartment", "House", "Condo", "Villa", "Townhouse"].includes(
					val,
				),
			"Invalid type",
		),
	location: z.string().min(1, "Location is required"),
	description: z.string().min(1, "Description is required"),
	specs: z
		.array(
			z.object({
				label: z.string().min(1, "Label is required"),
				value: z.string().min(1, "Value is required"),
			}),
		)
		.min(1, "Add at least one spec (e.g., Bedrooms)"),
	amenities: z.array(z.string()).min(1, "Add at least one amenity"),
	floorPlan: z.any().nullable().optional(),
	video: z.any().nullable().optional(),
	thumbnail: z.any().refine((val) => val !== null, "Thumbnail is required"),
	gallery: z
		.array(z.instanceof(File))
		.min(1, "At least one gallery image is required"),
});

type PropertyFormValues = z.infer<typeof schema>;

interface AddPropertyModalProps {
	isOpen: boolean;
	onClose: () => void;
}

const STEPS = [
	{
		id: 1,
		title: "Primary Details",
		fields: ["title", "price", "status", "type", "location", "description"],
	},
	{
		id: 2,
		title: "Specs & Amenities",
		fields: ["specs", "amenities"],
	},
	{
		id: 3,
		title: "Media & Assets",
		fields: ["floorPlan", "video", "thumbnail", "gallery"],
	},
];

const AddPropertyModal = ({ isOpen, onClose }: AddPropertyModalProps) => {
	const [currentStep, setCurrentStep] = useState(1);
	const [amenityInput, setAmenityInput] = useState("");

	const thumbnailRef = useRef<HTMLInputElement>(null);
	const galleryRef = useRef<HTMLInputElement>(null);
	const floorPlanRef = useRef<HTMLInputElement>(null);
	const videoRef = useRef<HTMLInputElement>(null);

	const { mutateAsync, isPending } = useCreateProperty();

	const {
		register,
		handleSubmit,
		control,
		setValue,
		reset,
		trigger,
		formState: { errors },
	} = useForm<PropertyFormValues>({
		resolver: zodResolver(schema),
		mode: "onChange",
		reValidateMode: "onChange",
		defaultValues: {
			title: "",
			price: "",
			location: "",
			description: "",
			amenities: [],
			floorPlan: null,
			video: null,
			specs: [
				{ label: "Bedrooms", value: "" },
				{ label: "Bathrooms", value: "" },
				{ label: "Square Area", value: "" },
				{ label: "Year Built", value: "" },
			],
			thumbnail: null,
			gallery: [],
		},
	});

	const {
		fields: specFields,
		append: appendSpec,
		remove: removeSpec,
	} = useFieldArray({
		control,
		name: "specs",
	});

	const thumbnailFile = useWatch({ control, name: "thumbnail" });
	const floorPlanFile = useWatch({ control, name: "floorPlan" });
	const videoFile = useWatch({ control, name: "video" });
	const galleryFiles = useWatch({ control, name: "gallery" }) || [];
	const amenitiesList = useWatch({ control, name: "amenities" }) || [];

	if (!isOpen) return null;

	const handleNext = async () => {
		// eslint-disable-next-line
		const fieldsToValidate = STEPS[currentStep - 1].fields as any[];
		const isStepValid = await trigger(fieldsToValidate);

		if (isStepValid) {
			setCurrentStep((prev) => prev + 1);
		}
	};

	const handleBack = () => {
		setCurrentStep((prev) => prev - 1);
	};

	const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files[0]) {
			setValue("thumbnail", e.target.files[0], { shouldValidate: true });
		}
	};

	const handleFloorPlanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files[0]) {
			setValue("floorPlan", e.target.files[0], { shouldValidate: true });
		}
	};

	const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files[0]) {
			setValue("video", e.target.files[0], { shouldValidate: true });
		}
	};

	const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files) {
			const newFiles = Array.from(e.target.files);
			setValue("gallery", [...galleryFiles, ...newFiles], {
				shouldValidate: true,
			});
		}
	};

	const removeGalleryImage = (index: number) => {
		setValue(
			"gallery",
			galleryFiles.filter((_, i) => i !== index),
			{ shouldValidate: true },
		);
	};

	// --- Amenities Input Handlers ---
	const handleAddAmenity = (
		e:
			| React.KeyboardEvent<HTMLInputElement>
			| React.MouseEvent<HTMLButtonElement>,
	) => {
		e.preventDefault();
		const trimmedInput = amenityInput.trim();
		if (trimmedInput && !amenitiesList.includes(trimmedInput)) {
			setValue("amenities", [...amenitiesList, trimmedInput], {
				shouldValidate: true,
			});
			setAmenityInput("");
		}
	};

	const handleRemoveAmenity = (amenityToRemove: string) => {
		setValue(
			"amenities",
			amenitiesList.filter((a) => a !== amenityToRemove),
			{ shouldValidate: true },
		);
	};
	// --------------------------------

	const handleClose = () => {
		reset();
		setCurrentStep(1);
		onClose();
	};

	const onSubmit = async (data: PropertyFormValues) => {
		try {
			const formData = new FormData();

			formData.append("title", data.title);
			formData.append("price", data.price);
			formData.append("status", data.status);
			formData.append("type", data.type);
			formData.append("location", data.location);
			formData.append("description", data.description);

			formData.append("specs", JSON.stringify(data.specs));
			formData.append("amenities", JSON.stringify(data.amenities));

			if (data.thumbnail) {
				formData.append("image", data.thumbnail);
			}
			if (data.floorPlan) {
				formData.append("floorPlan", data.floorPlan);
			}
			if (data.video) {
				formData.append("video", data.video);
			}

			if (data.gallery && data.gallery.length > 0) {
				data.gallery.forEach((file) => {
					formData.append("images", file);
				});
			}

			await mutateAsync(formData);
			handleClose();
		} catch (error) {
			console.error("Failed to submit property:", error);
		}
	};

	return (
		<div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-[#2F4F4D]/90 backdrop-blur-md font-serif text-[#DBD6AC]">
			<div className="bg-[#2F4F4D] border border-[#DBD6AC]/30 w-full max-w-4xl max-h-[95vh] overflow-hidden relative shadow-2xl flex flex-col">
				{/* Header */}
				<div className="p-6 border-b border-[#DBD6AC]/20 flex justify-between items-center bg-[#DBD6AC] text-[#2F4F4D]">
					<div>
						<h2 className="text-xl font-bold uppercase tracking-[0.2em]">
							New Property Listing
						</h2>
						<p className="text-[10px] uppercase tracking-widest opacity-70 font-sans font-bold mt-1">
							Step {currentStep} of {STEPS.length}:{" "}
							{STEPS[currentStep - 1].title}
						</p>
					</div>
					<button
						onClick={handleClose}
						className="hover:rotate-90 transition-transform duration-300 p-2 cursor-pointer"
					>
						<X size={20} />
					</button>
				</div>

				{/* Progress Bar Indicator */}
				<div className="w-full bg-[#DBD6AC]/10 h-1">
					<div
						className="bg-[#DBD6AC] h-full transition-all duration-500 ease-in-out"
						style={{
							width: `${(currentStep / STEPS.length) * 100}%`,
						}}
					/>
				</div>

				{/* Form Body */}
				<div className="p-8 overflow-y-auto custom-scrollbar flex-1">
					{/* SECTION 1: Basic Details */}
					{currentStep === 1 && (
						<div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
							<div className="border-b border-[#DBD6AC]/10 pb-2">
								<h3 className="text-sm uppercase tracking-[0.3em] font-bold">
									1. Primary Details
								</h3>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
								<div className="space-y-2">
									<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
										<Type size={12} /> Title
									</label>
									<input
										{...register("title")}
										type="text"
										placeholder="e.g. Hillside View House"
										className="w-full bg-transparent border-b border-[#DBD6AC]/20 py-2 text-[#DBD6AC] outline-none focus:border-[#DBD6AC] transition-colors uppercase tracking-widest text-sm"
									/>
									{errors.title && (
										<p className="text-red-400 text-xs">
											{errors.title.message}
										</p>
									)}
								</div>

								<div className="space-y-2">
									<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
										<Tag size={12} /> Price
									</label>

									<div className="flex items-center border-b border-[#DBD6AC]/20">
										<span className="text-[#DBD6AC]/70 text-sm pr-2">
											AED
										</span>
										<input
											{...register("price", {
												pattern: {
													value: /^\d+$/,
													message:
														"Only numbers are allowed",
												},
											})}
											type="text"
											inputMode="numeric"
											placeholder="9200"
											onInput={(e) => {
												e.currentTarget.value =
													e.currentTarget.value.replace(
														/[^0-9]/g,
														"",
													);
											}}
											className="w-full bg-transparent py-2 text-[#DBD6AC] outline-none focus:border-[#DBD6AC] transition-colors tracking-widest text-sm"
										/>
									</div>

									{errors.price && (
										<p className="text-red-400 text-xs">
											{errors.price.message}
										</p>
									)}
								</div>

								<div className="space-y-2 md:col-span-2">
									<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
										<MapPin size={12} /> Location
									</label>
									<input
										{...register("location")}
										type="text"
										placeholder="e.g. Miami, FL"
										className="w-full bg-transparent border-b border-[#DBD6AC]/20 pb-2 text-[#DBD6AC] outline-none focus:border-[#DBD6AC] transition-colors uppercase tracking-widest text-sm"
									/>
									{errors.location && (
										<p className="text-red-400 text-xs">
											{errors.location.message}
										</p>
									)}
								</div>

								<div className="grid grid-cols-2 md:col-span-2 gap-4">
									<div className="space-y-2">
										<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40">
											Status
										</label>

										<div className="relative">
											<select
												{...register("status")}
												className="w-full bg-[#2F4F4D] border-b border-[#DBD6AC]/20 pb-2 pl-1 pr-8 text-[#DBD6AC] outline-none focus:border-[#DBD6AC] uppercase tracking-widest text-xs appearance-none cursor-pointer"
											>
												<option value="">
													Select...
												</option>
												<option value="For Rent">
													For Rent
												</option>
												<option value="For Buy">
													For Buy
												</option>
											</select>

											<ChevronDown
												size={14}
												className="absolute right-2 top-1/2 -translate-y-1/2 text-[#DBD6AC]/60 pointer-events-none"
											/>
										</div>

										{errors.status && (
											<p className="text-red-400 text-xs">
												{errors.status.message}
											</p>
										)}
									</div>
									<div className="space-y-2">
										<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40">
											Type
										</label>

										<div className="relative">
											<select
												{...register("type")}
												className="w-full bg-[#2F4F4D] border-b border-[#DBD6AC]/20 pb-2 pl-1 pr-8 text-[#DBD6AC] outline-none focus:border-[#DBD6AC] uppercase tracking-widest text-xs appearance-none cursor-pointer"
											>
												<option value="">
													Select...
												</option>
												<option value="Apartment">
													Apartment
												</option>
												<option value="House">
													House
												</option>
												<option value="Condo">
													Condo
												</option>
												<option value="Villa">
													Villa
												</option>
												<option value="Townhouse">
													Townhouse
												</option>
											</select>

											<ChevronDown
												size={14}
												className="absolute right-2 top-1/2 -translate-y-1/2 text-[#DBD6AC]/60 pointer-events-none"
											/>
										</div>

										{errors.type && (
											<p className="text-red-400 text-xs">
												{errors.type.message}
											</p>
										)}
									</div>
								</div>
							</div>

							<div className="space-y-2">
								<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
									<AlignLeft size={12} /> Description
								</label>
								<textarea
									{...register("description")}
									rows={4}
									className="w-full bg-[#DBD6AC]/5 border border-[#DBD6AC]/20 p-4 text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/50 transition-colors text-sm font-sans resize-y"
									placeholder="Enter full property description..."
								/>
								{errors.description && (
									<p className="text-red-400 text-xs">
										{errors.description.message}
									</p>
								)}
							</div>
						</div>
					)}

					{/* SECTION 2: Specifications & Amenities */}
					{currentStep === 2 && (
						<div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
							<div className="border-b border-[#DBD6AC]/10 pb-2 flex justify-between items-center">
								<h3 className="text-sm uppercase tracking-[0.3em] font-bold">
									2. Specs & Amenities
								</h3>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
								{/* SPECS SECTION */}
								<div className="space-y-4 border border-[#DBD6AC]/10 p-4 bg-[#DBD6AC]/5 flex flex-col justify-between">
									<div>
										<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/60 mb-4 block">
											Property Specs
										</label>
										<div className="space-y-4">
											{specFields.map((field, index) => (
												<div
													key={field.id}
													className="flex gap-4 items-end"
												>
													<div className="flex-1">
														<input
															{...register(
																`specs.${index}.label`,
															)}
															placeholder="Label (e.g. Bedrooms)"
															className="w-full bg-transparent border-b border-[#DBD6AC]/20 py-1 text-[#DBD6AC]/70 outline-none focus:text-[#DBD6AC] focus:border-[#DBD6AC] text-xs font-sans transition-colors"
														/>
													</div>
													<div className="flex-1">
														<input
															{...register(
																`specs.${index}.value` as const,
															)}
															placeholder="Value (e.g. 4+)"
															className="w-full bg-transparent border-b border-[#DBD6AC]/20 py-1 text-[#DBD6AC] outline-none focus:border-[#DBD6AC] text-xs font-sans transition-colors"
														/>
													</div>
													<button
														type="button"
														onClick={() =>
															removeSpec(index)
														}
														className="pb-1 text-[#DBD6AC]/40 hover:text-red-400 transition-colors"
													>
														<Trash2 size={14} />
													</button>
												</div>
											))}
										</div>
										{errors.specs && (
											<p className="text-red-400 text-xs mt-2">
												{/* eslint-disable-next-line */}
												{(errors.specs as any)
													.message ||
													"Check spec fields"}
											</p>
										)}
									</div>
									<button
										type="button"
										onClick={() =>
											appendSpec({ label: "", value: "" })
										}
										className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-[#DBD6AC]/70 hover:text-[#DBD6AC] transition-colors mt-6 pt-4 border-t border-[#DBD6AC]/10 w-max"
									>
										<Plus size={14} /> Add Custom Spec
									</button>
								</div>

								{/* AMENITIES SECTION */}
								<div className="space-y-4">
									<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
										<ListPlus size={12} /> Amenities
									</label>

									<div className="flex gap-2">
										<input
											type="text"
											value={amenityInput}
											onChange={(e) =>
												setAmenityInput(e.target.value)
											}
											onKeyDown={(e) => {
												if (e.key === "Enter")
													handleAddAmenity(e);
											}}
											placeholder="e.g. Pool, Gym, Balcony (Press Enter)"
											className="flex-1 bg-transparent border-b border-[#DBD6AC]/20 py-2 text-[#DBD6AC] outline-none focus:border-[#DBD6AC] transition-colors text-sm font-sans"
										/>
										<button
											type="button"
											onClick={handleAddAmenity}
											className="bg-[#DBD6AC]/10 hover:bg-[#DBD6AC]/20 text-[#DBD6AC] px-4 rounded-sm transition-colors uppercase text-[10px] tracking-widest font-bold"
										>
											Add
										</button>
									</div>

									{/* Chips Display */}
									<div className="flex flex-wrap gap-2 pt-2">
										{amenitiesList.map((amenity, index) => (
											<div
												key={index}
												className="flex items-center gap-2 bg-[#DBD6AC]/10 border border-[#DBD6AC]/20 px-3 py-1.5 rounded-full"
											>
												<span className="text-xs font-sans text-[#DBD6AC]">
													{amenity}
												</span>
												<button
													type="button"
													onClick={() =>
														handleRemoveAmenity(
															amenity,
														)
													}
													className="text-[#DBD6AC]/50 hover:text-red-400 transition-colors"
												>
													<X size={12} />
												</button>
											</div>
										))}
									</div>

									{errors.amenities && (
										<p className="text-red-400 text-xs">
											{errors.amenities.message}
										</p>
									)}
								</div>
							</div>
						</div>
					)}

					{/* SECTION 3: Media & Links */}
					{currentStep === 3 && (
						<div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
							<div className="border-b border-[#DBD6AC]/10 pb-2">
								<h3 className="text-sm uppercase tracking-[0.3em] font-bold">
									3. Media & Assets
								</h3>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
								{/* Main Thumbnail Upload */}
								<div className="space-y-4">
									<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
										<ImageIcon size={12} /> Main Thumbnail
									</label>
									<input
										type="file"
										accept="image/*"
										ref={thumbnailRef}
										onChange={handleThumbnailChange}
										className="hidden"
									/>

									{thumbnailFile ? (
										<div className="relative w-full aspect-video border border-[#DBD6AC]/20 overflow-hidden group">
											<FilePreviewImage
												file={thumbnailFile}
												alt="Thumbnail"
												className="object-cover"
											/>
											<button
												type="button"
												onClick={() =>
													setValue("thumbnail", null)
												}
												className="absolute inset-0 bg-red-500/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
											>
												<Trash2 className="text-white" />
											</button>
										</div>
									) : (
										<div
											onClick={() =>
												thumbnailRef.current?.click()
											}
											className="border-2 border-dashed border-[#DBD6AC]/20 bg-[#DBD6AC]/5 aspect-video flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-[#DBD6AC]/50 transition-all group"
										>
											<UploadCloud
												className="text-[#DBD6AC]/40 group-hover:text-[#DBD6AC] transition-colors"
												size={24}
											/>
											<p className="text-[9px] uppercase tracking-widest font-bold">
												Upload Cover
											</p>
										</div>
									)}
									{errors.thumbnail && (
										<p className="text-red-400 text-xs">
											{errors.thumbnail.message as string}
										</p>
									)}
								</div>

								{/* Floor Plan Upload */}
								<div className="space-y-4">
									<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
										<LayoutDashboard size={12} /> Floor Plan
									</label>
									<input
										type="file"
										accept="image/*,application/pdf"
										ref={floorPlanRef}
										onChange={handleFloorPlanChange}
										className="hidden"
									/>

									{floorPlanFile ? (
										<div className="relative w-full aspect-video border border-[#DBD6AC]/20 overflow-hidden group bg-[#DBD6AC]/5 flex items-center justify-center">
											{floorPlanFile.type.startsWith(
												"image/",
											) ? (
												<FilePreviewImage
													file={floorPlanFile}
													alt="Floor Plan"
													className="object-cover opacity-60"
												/>
											) : (
												<p className="text-xs text-[#DBD6AC] truncate px-4 font-sans font-bold">
													{floorPlanFile.name}
												</p>
											)}
											<button
												type="button"
												onClick={() =>
													setValue("floorPlan", null)
												}
												className="absolute inset-0 bg-red-500/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity z-10"
											>
												<Trash2 className="text-white" />
											</button>
										</div>
									) : (
										<div
											onClick={() =>
												floorPlanRef.current?.click()
											}
											className="border-2 border-dashed border-[#DBD6AC]/20 bg-[#DBD6AC]/5 aspect-video flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-[#DBD6AC]/50 transition-all group"
										>
											<UploadCloud
												className="text-[#DBD6AC]/40 group-hover:text-[#DBD6AC] transition-colors"
												size={24}
											/>
											<p className="text-[9px] uppercase tracking-widest font-bold">
												Upload Plan
											</p>
										</div>
									)}
								</div>

								{/* Video Upload */}
								<div className="space-y-4">
									<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
										<Video size={12} /> Video Tour
									</label>
									<input
										type="file"
										accept="video/*"
										ref={videoRef}
										onChange={handleVideoChange}
										className="hidden"
									/>

									{videoFile ? (
										<div className="relative w-full aspect-video border border-[#DBD6AC]/20 overflow-hidden group bg-[#000]">
											<FilePreviewVideo
												file={videoFile}
												className="w-full h-full object-cover opacity-80"
											/>
											<button
												type="button"
												onClick={() =>
													setValue("video", null)
												}
												className="absolute inset-0 bg-red-500/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
											>
												<Trash2 className="text-white" />
											</button>
										</div>
									) : (
										<div
											onClick={() =>
												videoRef.current?.click()
											}
											className="border-2 border-dashed border-[#DBD6AC]/20 bg-[#DBD6AC]/5 aspect-video flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-[#DBD6AC]/50 transition-all group"
										>
											<UploadCloud
												className="text-[#DBD6AC]/40 group-hover:text-[#DBD6AC] transition-colors"
												size={24}
											/>
											<p className="text-[9px] uppercase tracking-widest font-bold">
												Upload Video
											</p>
										</div>
									)}
								</div>
							</div>

							<div className="mt-8 border-t border-[#DBD6AC]/10 pt-8 space-y-4">
								{/* Gallery Upload */}
								<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
									<ImageIcon size={12} /> Visual Gallery (
									{galleryFiles.length})
								</label>
								<input
									type="file"
									multiple
									accept="image/*"
									ref={galleryRef}
									onChange={handleGalleryChange}
									className="hidden"
								/>

								<div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
									<div
										onClick={() =>
											galleryRef.current?.click()
										}
										className="border-2 border-dashed border-[#DBD6AC]/20 bg-[#DBD6AC]/5 aspect-square flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[#DBD6AC]/50 transition-all group"
									>
										<Plus
											className="text-[#DBD6AC]/40 group-hover:text-[#DBD6AC] transition-colors"
											size={20}
										/>
										<p className="text-[8px] uppercase tracking-widest font-bold text-center px-2">
											Add Images
										</p>
									</div>

									{galleryFiles.map((file, index) => (
										<div
											key={`${file.name}-${index}`}
											className="relative aspect-square border border-[#DBD6AC]/20 overflow-hidden group"
										>
											<FilePreviewImage
												file={file}
												alt={`Gallery ${index}`}
												className="object-cover"
											/>
											<button
												type="button"
												onClick={() =>
													removeGalleryImage(index)
												}
												className="absolute inset-0 bg-red-500/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity backdrop-blur-sm"
											>
												<Trash2
													size={16}
													className="text-white"
												/>
											</button>
										</div>
									))}
								</div>
								{errors.gallery && (
									<p className="text-red-400 text-xs">
										{errors.gallery.message as string}
									</p>
								)}
							</div>
						</div>
					)}
				</div>

				{/* Navigation / Submit Footer */}
				<div className="p-6 border-t border-[#DBD6AC]/20 bg-[#2F4F4D] flex justify-between items-center">
					<button
						type="button"
						onClick={handleBack}
						disabled={currentStep === 1 || isPending}
						className={`flex items-center gap-2 text-xs uppercase font-bold tracking-widest px-6 py-3 transition-colors ${
							currentStep === 1 || isPending
								? "opacity-30 cursor-not-allowed text-[#DBD6AC]"
								: "text-[#DBD6AC] hover:text-white hover:bg-[#DBD6AC]/10"
						}`}
					>
						<ChevronLeft size={16} /> Back
					</button>

					{currentStep < STEPS.length ? (
						<button
							type="button"
							onClick={handleNext}
							disabled={isPending}
							className="flex items-center gap-2 bg-[#DBD6AC] text-[#2F4F4D] px-8 py-3 text-xs uppercase font-bold tracking-[0.2em] hover:bg-white transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
						>
							Next Step <ChevronRight size={16} />
						</button>
					) : (
						<button
							type="button"
							onClick={handleSubmit(onSubmit)}
							disabled={isPending}
							className="flex items-center gap-2 bg-[#DBD6AC] text-[#2F4F4D] px-8 py-3 text-xs uppercase font-bold tracking-[0.2em] hover:bg-white transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{isPending ? "Publishing..." : "Publish Listing"}
						</button>
					)}
				</div>
			</div>
		</div>
	);
};

export default AddPropertyModal;
