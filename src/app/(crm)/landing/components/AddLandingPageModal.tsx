"use client";

import { useRef, useState } from "react";
import { useForm, useFieldArray, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Image from "next/image";
import {
	X,
	Save,
	Upload,
	Plus,
	Trash2,
	Settings,
	MapPin,
	Users,
	Tag,
	Sparkles,
	Bold,
	Italic,
	List,
	Heading1,
	Heading2,
	Heading3,
} from "lucide-react";
import type { PropertyListing } from "../data/MOCK_LANDING";
import { useCreateLanding } from "@/queries/landing.query";
import { toast } from "sonner";

const CURRENCIES = ["USD", "AED", "GBP", "EUR"] as const;
const LISTING_TYPES = ["rent", "sale"] as const;
const STATUS_OPTIONS = ["Active", "Pending", "Sold", "Rented"] as const;
const PROPERTY_TYPES = [
	"House",
	"Apartment",
	"Penthouse",
	"Villa",
	"Studio",
	"Townhouse",
];

const listingSchema = z.object({
	title: z.string().min(1, "Title is required"),

	description: z
		.string()
		.min(1, "Description is required")
		.refine((val) => val !== "<p></p>", {
			message: "Description is required",
		}),

	price: z.number().positive("Enter a valid price"),

	currency: z.enum(CURRENCIES),

	listingType: z.enum(LISTING_TYPES),

	priceUnit: z.enum(["month", "year", "total"]),

	status: z.enum(STATUS_OPTIONS),

	address: z.object({
		line: z.string().min(1, "Address is required"),
		city: z.string().min(1, "City is required"),
		area: z.string().min(1, "Area is required"),
		country: z.string().min(1, "Country is required"),
	}),

	specs: z.object({
		bedrooms: z.string().min(1, "Required"),
		bathrooms: z.string().min(1, "Required"),
		squareArea: z.string().min(1, "Required"),
		yearBuilt: z.string().min(1, "Required"),
		propertyType: z.string().min(1, "Required"),
	}),

	agent: z.object({
		id: z.string().optional(),
		name: z.string().min(1, "Agent name is required"),
		role: z.string().min(1, "Agent role is required"),
		phone: z.string().optional(),
		email: z
			.string()
			.optional()
			.refine((v) => !v || z.string().email().safeParse(v).success, {
				message: "Enter a valid email",
			}),
	}),

	floorPlan: z
		.object({
			file: z.instanceof(File),
			label: z.string().min(1),
		})
		.optional(),

	floorPlanUrl: z.string().optional(),

	images: z
		.array(
			z.object({
				url: z.string(),
				file: z.instanceof(File),
				alt: z.string(),
			}),
		)
		.min(1, "Add at least one image"),

	amenities: z
		.array(
			z.object({
				label: z.string().min(1, "Required"),
			}),
		)
		.min(1, "Add at least one amenity"),

	highlights: z
		.array(
			z.object({
				text: z.string().min(1, "Required"),
			}),
		)
		.min(1, "Add at least one highlight"),

	neighborhoodInsights: z.array(
		z.object({
			title: z.string().min(1, "Required"),
			subtitle: z.string().min(1, "Required"),
			distance: z.string().min(1, "Required"),
			rating: z.string().min(1, "Required"),
		}),
	),
});

type ListingFormValues = z.infer<typeof listingSchema>;

interface AddLandingPageModalProps {
	isOpen: boolean;
	onClose: () => void;
	onCreate?: (property: PropertyListing) => void;
}

const AddLandingPageModal = ({ isOpen, onClose }: AddLandingPageModalProps) => {
	const { mutate: createLanding, isPending } = useCreateLanding();

	const fileInputRef = useRef<HTMLInputElement>(null);
	const floorPlanInputRef = useRef<HTMLInputElement>(null);
	const [amenityDraft, setAmenityDraft] = useState("");
	const [highlightDraft, setHighlightDraft] = useState("");

	const {
		register,
		handleSubmit,
		setValue,
		control,
		reset,
		formState: { errors },
	} = useForm<ListingFormValues>({
		resolver: zodResolver(listingSchema),
		defaultValues: {
			title: "",
			description: "",
			price: 0,
			currency: "AED",
			listingType: "rent",
			priceUnit: "month",
			status: "Active",

			address: {
				line: "",
				city: "",
				area: "",
				country: "",
			},

			specs: {
				bedrooms: "",
				bathrooms: "",
				squareArea: "",
				yearBuilt: "",
				propertyType: "House",
			},

			agent: {
				id: "",
				name: "",
				role: "",

				phone: "",
				email: "",
			},

			floorPlan: undefined,
			floorPlanUrl: "",

			images: [],
			amenities: [],
			highlights: [],
			neighborhoodInsights: [
				{
					title: "",
					subtitle: "",
					distance: "",
					rating: "",
				},
			],
		},
	});

	const listingType = useWatch({ control, name: "listingType" });
	const status = useWatch({ control, name: "status" });
	const currency = useWatch({ control, name: "currency" });
	const priceUnit = useWatch({ control, name: "priceUnit" });
	const propertyType = useWatch({ control, name: "specs.propertyType" });
	const images = useWatch({ control, name: "images" });
	const floorPlanUrl = useWatch({ control, name: "floorPlanUrl" });

	const editor = useEditor({
		extensions: [
			StarterKit.configure({
				heading: { levels: [1, 2, 3] },
				bulletList: { HTMLAttributes: { class: "list-disc pl-6" } },
				listItem: { HTMLAttributes: { class: "text-[#DBD6AC]/80" } },
			}),
			Placeholder.configure({
				placeholder: "Describe the property...",
			}),
		],
		content: "",
		immediatelyRender: false,
		editorProps: {
			attributes: {
				class: "prose prose-invert max-w-none focus:outline-none min-h-[180px] text-[#DBD6AC]/80 font-sans leading-relaxed",
			},
		},
		onUpdate: ({ editor }) => {
			setValue("description", editor.getHTML(), {
				shouldValidate: true,
			});
		},
	});

	const imagesArray = useFieldArray({ control, name: "images" });
	const amenitiesArray = useFieldArray({ control, name: "amenities" });
	const highlightsArray = useFieldArray({ control, name: "highlights" });
	const insightsArray = useFieldArray({
		control,
		name: "neighborhoodInsights",
	});

	const priceUnitOptions =
		listingType === "sale"
			? (["total"] as const)
			: (["month", "year"] as const);

	const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = e.target.files;
		if (!files) return;

		Array.from(files).forEach((file) => {
			const previewUrl = URL.createObjectURL(file);

			imagesArray.append({
				url: previewUrl,
				file,
				alt: file.name.replace(/\.[^/.]+$/, ""),
			});
		});

		e.target.value = "";
	};

	const handleFloorPlanUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;

		setValue("floorPlan", { file, label: file.name });
		setValue("floorPlanUrl", URL.createObjectURL(file));
	};

	const addAmenity = () => {
		if (!amenityDraft.trim()) return;
		amenitiesArray.append({ label: amenityDraft.trim() });
		setAmenityDraft("");
	};

	const addHighlight = () => {
		if (!highlightDraft.trim()) return;
		highlightsArray.append({ text: highlightDraft.trim() });
		setHighlightDraft("");
	};

	const handleClose = () => {
		reset({
			title: "",
			description: "",
			price: 0,
			currency: "AED",
			listingType: "rent",
			priceUnit: "month",
			status: "Active",
			address: {
				line: "",
				city: "",
				area: "",
				country: "",
			},
			specs: {
				bedrooms: "",
				bathrooms: "",
				squareArea: "",
				yearBuilt: "",
				propertyType: "House",
			},
			agent: {
				id: "",
				name: "",
				role: "",
				phone: "",
				email: "",
			},
			floorPlan: undefined,
			floorPlanUrl: "",
			images: [],
			amenities: [],
			highlights: [],
			neighborhoodInsights: [
				{
					title: "",
					subtitle: "",
					distance: "",
					rating: "",
				},
			],
		});

		editor?.commands.clearContent();

		if (fileInputRef.current) fileInputRef.current.value = "";
		if (floorPlanInputRef.current) floorPlanInputRef.current.value = "";

		setAmenityDraft("");
		setHighlightDraft("");

		onClose();
	};

	const onSubmit = (data: ListingFormValues) => {
		const formData = new FormData();

		formData.append("title", data.title);
		formData.append("description", data.description);
		formData.append("price", String(data.price));
		formData.append("currency", data.currency);
		formData.append("priceUnit", data.priceUnit);
		formData.append("listingType", data.listingType);
		formData.append("status", data.status);

		// Address
		formData.append(
			"address",
			JSON.stringify({
				line: data.address.line,
				city: data.address.city,
				area: data.address.area,
				country: data.address.country,
			}),
		);

		// Specs
		formData.append(
			"specs",
			JSON.stringify([
				{ label: "Bedrooms", value: data.specs.bedrooms },
				{ label: "Bathrooms", value: data.specs.bathrooms },
				{ label: "Square Area", value: data.specs.squareArea },
				{ label: "Year Built", value: data.specs.yearBuilt },
				{ label: "Property Type", value: data.specs.propertyType },
			]),
		);

		// Agent
		formData.append(
			"agent",
			JSON.stringify({
				name: data.agent.name,
				role: data.agent.role,
				phone: data.agent.phone ?? "",
				email: data.agent.email ?? "",
			}),
		);

		// Floor Plan
		if (data.floorPlan?.file) {
			formData.append("floorPlan", data.floorPlan.file);
		}

		// Images
		data.images.forEach((img) => {
			formData.append("images", img.file);
		});

		// Amenities
		formData.append(
			"amenities",
			JSON.stringify(
				data.amenities.map((item) => ({ label: item.label })),
			),
		);

		// Highlights
		formData.append(
			"highlights",
			JSON.stringify(
				data.highlights.map((item) => ({ text: item.text })),
			),
		);

		// Neighborhood Insights
		formData.append(
			"neighborhoodInsights",
			JSON.stringify(
				data.neighborhoodInsights.map((item) => ({
					title: item.title,
					subtitle: item.subtitle,
					distance: item.distance,
					rating: item.rating,
				})),
			),
		);

		createLanding(formData, {
			onSuccess: () => {
				toast.success("Listing saved successfully");
				handleClose();
			},
			onError: () => {
				toast.error("Failed to save listing");
			},
		});
	};

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-100 flex items-center justify-center p-4">
			<div
				className="absolute inset-0 bg-[#2F4F4D]/98 backdrop-blur-md"
				onClick={handleClose}
			/>

			<div className="relative w-full max-w-4xl max-h-[90vh] bg-[#2F4F4D] border border-[#DBD6AC]/20 flex flex-col overflow-hidden shadow-2xl">
				{/* --- HEADER --- */}
				<div className="flex items-center justify-between px-6 py-4 border-b border-[#DBD6AC]/10 bg-black/10 shrink-0">
					<div className="flex items-center gap-3">
						<div
							className={`w-1.5 h-1.5 rounded-full ${
								status === "Active"
									? "bg-emerald-400 animate-pulse"
									: status === "Pending"
										? "bg-amber-400/60"
										: "bg-[#DBD6AC]/40"
							}`}
						/>
						<h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#DBD6AC]">
							New Landing Page
						</h2>
					</div>
					<div className="flex items-center gap-3">
						<button
							onClick={() => handleSubmit(onSubmit)()}
							disabled={isPending}
							className={`flex items-center gap-2 px-5 py-2 text-[9px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
								isPending
									? "bg-[#DBD6AC]/50 text-[#2F4F4D]/50 cursor-not-allowed"
									: "bg-[#DBD6AC] text-[#2F4F4D] hover:bg-white active:scale-95"
							}`}
						>
							<Save
								size={12}
								className={isPending ? "animate-pulse" : ""}
							/>
							<span className="hidden md:block">
								{isPending ? "Saving..." : "Save Listing"}
							</span>
						</button>
						<button
							onClick={handleClose}
							className="p-2 text-[#DBD6AC]/50 hover:text-[#DBD6AC] transition-colors cursor-pointer"
						>
							<X size={18} />
						</button>
					</div>
				</div>

				{/* --- SCROLLABLE CONTENT --- */}
				<div className="flex-1 overflow-y-auto custom-scrollbar">
					<div className="py-7 px-5 md:px-10 mx-auto space-y-16">
						{/* 1. Images */}
						<section className="space-y-4">
							<label className="text-[9px] uppercase tracking-[0.2em] text-[#DBD6AC]/40 font-bold">
								Property Images
							</label>

							<div className="grid grid-cols-2 md:grid-cols-3 gap-3">
								{imagesArray.fields.map((field, index) => (
									<div
										key={field.id}
										className="relative h-32 border border-[#DBD6AC]/10 bg-black/20 overflow-hidden group"
									>
										{images?.[index]?.url && (
											<Image
												src={images[index].url}
												alt={
													images?.[index]?.alt ||
													"Property image"
												}
												fill
												className="object-cover opacity-70"
											/>
										)}
										<div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
											<button
												type="button"
												onClick={() =>
													imagesArray.remove(index)
												}
												title="Remove"
												className="p-2 bg-[#2F4F4D] cursor-pointer"
											>
												<Trash2
													size={14}
													className="text-red-400"
												/>
											</button>
										</div>
									</div>
								))}

								<div
									onClick={() =>
										fileInputRef.current?.click()
									}
									className="h-32 border border-dashed border-[#DBD6AC]/20 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[#DBD6AC]/40 transition-all text-center p-2"
								>
									<Upload
										size={18}
										className="text-[#DBD6AC]/40"
									/>
									<div className="flex flex-col items-center">
										<span className="text-[11px] uppercase tracking-widest text-[#DBD6AC]/40">
											Add Images
										</span>
										<span className="text-[10px] text-[#DBD6AC]/30 mt-1">
											(JPG, PNG only)
										</span>
									</div>
								</div>

								<input
									type="file"
									ref={fileInputRef}
									onChange={handleImageUpload}
									accept="image/jpeg, image/png"
									multiple
									className="hidden"
								/>
							</div>
						</section>

						{/* 2. Title & Description */}
						<section className="space-y-6">
							<div className="space-y-2">
								<label className="text-[9px] uppercase tracking-[0.2em] text-[#DBD6AC]/40 font-bold">
									Headline
								</label>
								<textarea
									rows={2}
									{...register("title")}
									onChange={(e) => {
										register("title").onChange(e);
										e.target.style.height = "auto";
										e.target.style.height =
											e.target.scrollHeight + "px";
									}}
									placeholder="ENTER PROPERTY TITLE..."
									className={`w-full bg-transparent text-2xl md:text-4xl font-bold tracking-tighter text-[#DBD6AC] outline-none placeholder:text-[#DBD6AC]/10 resize-y leading-tight overflow-visible border-b pb-1 ${
										errors.title
											? "border-red-500/50"
											: "border-transparent"
									}`}
								/>
								{errors.title && (
									<FieldError
										message={errors.title.message}
									/>
								)}
							</div>

							<div className="space-y-2">
								<label className="text-[9px] uppercase tracking-[0.2em] text-[#DBD6AC]/40 font-bold">
									Description
								</label>

								<div className="flex items-center gap-1 flex-wrap border border-[#DBD6AC]/10 bg-black/20 p-1 w-fit">
									<ToolbarButton
										active={editor?.isActive("heading", {
											level: 1,
										})}
										onClick={() =>
											editor
												?.chain()
												.focus()
												.toggleHeading({ level: 1 })
												.run()
										}
										icon={<Heading1 size={14} />}
										title="Heading 1"
									/>
									<ToolbarButton
										active={editor?.isActive("heading", {
											level: 2,
										})}
										onClick={() =>
											editor
												?.chain()
												.focus()
												.toggleHeading({ level: 2 })
												.run()
										}
										icon={<Heading2 size={14} />}
										title="Heading 2"
									/>
									<ToolbarButton
										active={editor?.isActive("heading", {
											level: 3,
										})}
										onClick={() =>
											editor
												?.chain()
												.focus()
												.toggleHeading({ level: 3 })
												.run()
										}
										icon={<Heading3 size={14} />}
										title="Heading 3"
									/>

									<div className="w-px h-4 bg-[#DBD6AC]/10 mx-1" />

									<ToolbarButton
										active={editor?.isActive("bold")}
										onClick={() =>
											editor
												?.chain()
												.focus()
												.toggleBold()
												.run()
										}
										icon={<Bold size={14} />}
										title="Bold"
									/>
									<ToolbarButton
										active={editor?.isActive("italic")}
										onClick={() =>
											editor
												?.chain()
												.focus()
												.toggleItalic()
												.run()
										}
										icon={<Italic size={14} />}
										title="Italic"
									/>

									<div className="w-px h-4 bg-[#DBD6AC]/10 mx-1" />

									<ToolbarButton
										active={editor?.isActive("bulletList")}
										onClick={() =>
											editor
												?.chain()
												.focus()
												.toggleBulletList()
												.run()
										}
										icon={<List size={14} />}
										title="Bullet List"
									/>
								</div>

								<style>{`
                                    .tiptap-editor h1 { font-size: 1.6em; font-weight: 700; color: #DBD6AC; margin: 0.6em 0 0.2em; line-height: 1.2; }
                                    .tiptap-editor h2 { font-size: 1.3em; font-weight: 700; color: #DBD6AC; margin: 0.6em 0 0.2em; line-height: 1.3; }
                                    .tiptap-editor h3 { font-size: 1.1em; font-weight: 700; color: #DBD6AC; margin: 0.6em 0 0.2em; line-height: 1.4; }
                                    .tiptap-editor ul { list-style-type: disc; padding-left: 1.5em; margin: 0.5em 0; }
                                    .tiptap-editor ul li { margin: 0.2em 0; color: rgba(219, 214, 172, 0.8); }
                                    .tiptap-editor p.is-editor-empty:first-child::before { color: rgba(219, 214, 172, 0.25); content: attr(data-placeholder); float: left; height: 0; pointer-events: none; }
                                `}</style>

								<div
									className={`tiptap-editor bg-black/20 border p-4 resize-y overflow-auto ${
										errors.description
											? "border-red-500/50"
											: "border-[#DBD6AC]/10"
									}`}
								>
									<EditorContent editor={editor} />
								</div>
								{errors.description && (
									<FieldError
										message={errors.description.message}
									/>
								)}
							</div>
						</section>

						{/* 3. Pricing & Status */}
						<section className="space-y-8 pt-8 border-t border-[#DBD6AC]/10">
							<div className="flex items-center gap-4 text-[#DBD6AC]/20">
								<div className="h-px flex-1 bg-current" />
								<Tag size={14} />
								<span className="text-[9px] uppercase tracking-[0.4em] font-bold">
									Pricing
								</span>
								<div className="h-px flex-1 bg-current" />
							</div>

							<div className="grid grid-cols-2 gap-6">
								<div className="space-y-2">
									<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
										Price
									</label>
									<input
										type="number"
										step="any"
										{...register("price", {
											valueAsNumber: true,
										})}
										className={`w-full bg-black/20 border p-4 text-xs text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40 ${
											errors.price
												? "border-red-500/50"
												: "border-[#DBD6AC]/10"
										}`}
										placeholder="0"
									/>
									{errors.price && (
										<FieldError
											message={errors.price.message}
										/>
									)}
								</div>

								<div className="space-y-2">
									<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
										Currency
									</label>
									<div className="flex gap-2">
										{CURRENCIES.map((c) => (
											<button
												key={c}
												type="button"
												onClick={() =>
													setValue("currency", c)
												}
												className={`flex-1 py-3 text-[9px] uppercase tracking-widest font-bold border transition-all ${
													currency === c
														? "bg-[#DBD6AC] text-[#2F4F4D] border-[#DBD6AC]"
														: "border-[#DBD6AC]/10 text-[#DBD6AC]/40 hover:border-[#DBD6AC]/20"
												}`}
											>
												{c}
											</button>
										))}
									</div>
								</div>
							</div>

							<div className="space-y-4">
								<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
									Listing Type
								</label>
								<div className="grid grid-cols-2 gap-2">
									{LISTING_TYPES.map((lt) => (
										<button
											key={lt}
											type="button"
											onClick={() => {
												setValue("listingType", lt);
												setValue(
													"priceUnit",
													lt === "sale"
														? "total"
														: "month",
												);
											}}
											className={`py-3 text-[9px] uppercase tracking-widest font-bold border transition-all ${
												listingType === lt
													? "bg-[#DBD6AC] text-[#2F4F4D] border-[#DBD6AC]"
													: "border-[#DBD6AC]/10 text-[#DBD6AC]/40 hover:border-[#DBD6AC]/20"
											}`}
										>
											For {lt}
										</button>
									))}
								</div>
							</div>

							<div className="space-y-4">
								<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
									Price Unit
								</label>
								<div className="flex gap-2">
									{priceUnitOptions.map((u) => (
										<button
											key={u}
											type="button"
											onClick={() =>
												setValue("priceUnit", u)
											}
											className={`flex-1 py-3 text-[9px] uppercase tracking-widest font-bold border transition-all ${
												priceUnit === u
													? "bg-[#DBD6AC] text-[#2F4F4D] border-[#DBD6AC]"
													: "border-[#DBD6AC]/10 text-[#DBD6AC]/40 hover:border-[#DBD6AC]/20"
											}`}
										>
											{u}
										</button>
									))}
								</div>
							</div>

							<div className="space-y-4">
								<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
									Status
								</label>
								<div className="flex gap-2">
									{STATUS_OPTIONS.map((s) => (
										<button
											key={s}
											type="button"
											onClick={() =>
												setValue("status", s)
											}
											className={`flex-1 py-3 text-[9px] uppercase tracking-widest font-bold border transition-all ${
												status === s
													? "bg-[#DBD6AC] text-[#2F4F4D] border-[#DBD6AC]"
													: "border-[#DBD6AC]/10 text-[#DBD6AC]/40 hover:border-[#DBD6AC]/20"
											}`}
										>
											{s}
										</button>
									))}
								</div>
							</div>
						</section>

						{/* 4. Address */}
						<section className="space-y-6 pt-8 border-t border-[#DBD6AC]/10">
							<div className="flex items-center gap-4 text-[#DBD6AC]/20">
								<div className="h-px flex-1 bg-current" />
								<MapPin size={14} />
								<span className="text-[9px] uppercase tracking-[0.4em] font-bold">
									Address
								</span>
								<div className="h-px flex-1 bg-current" />
							</div>

							<div className="grid grid-cols-1 gap-4">
								<Field
									label="Street / Building"
									placeholder="e.g. 123 Luxury Avenue, Apt 4B"
									error={errors.address?.line?.message}
									{...register("address.line")}
								/>
								<div className="grid grid-cols-2 gap-4">
									<Field
										label="City"
										placeholder="e.g. Dubai"
										error={errors.address?.city?.message}
										{...register("address.city")}
									/>
									<Field
										label="Area / Neighborhood"
										placeholder="e.g. Downtown Dubai"
										error={errors.address?.area?.message}
										{...register("address.area")}
									/>
								</div>
								<div className="grid grid-cols-3 gap-4">
									<Field
										label="Country"
										placeholder="e.g. UAE"
										error={errors.address?.country?.message}
										{...register("address.country")}
									/>
								</div>
							</div>
						</section>

						{/* 5. Specs */}
						<section className="space-y-6 pt-8 border-t border-[#DBD6AC]/10">
							<div className="flex items-center gap-4 text-[#DBD6AC]/20">
								<div className="h-px flex-1 bg-current" />
								<Settings size={14} />
								<span className="text-[9px] uppercase tracking-[0.4em] font-bold">
									Specifications
								</span>
								<div className="h-px flex-1 bg-current" />
							</div>

							<div className="grid grid-cols-2 gap-4">
								<Field
									label="Bedrooms"
									placeholder="e.g. 3"
									error={errors.specs?.bedrooms?.message}
									{...register("specs.bedrooms")}
								/>
								<Field
									label="Bathrooms"
									placeholder="e.g. 2.5"
									error={errors.specs?.bathrooms?.message}
									{...register("specs.bathrooms")}
								/>
								<Field
									label="Square Area"
									placeholder="e.g. 2,400 sq ft"
									error={errors.specs?.squareArea?.message}
									{...register("specs.squareArea")}
								/>
								<Field
									label="Year Built"
									placeholder="e.g. 2023"
									error={errors.specs?.yearBuilt?.message}
									{...register("specs.yearBuilt")}
								/>
							</div>

							<div className="space-y-4">
								<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
									Property Type
								</label>
								<div className="grid grid-cols-3 gap-2">
									{PROPERTY_TYPES.map((pt) => (
										<button
											key={pt}
											type="button"
											onClick={() =>
												setValue(
													"specs.propertyType",
													pt,
												)
											}
											className={`py-3 text-[9px] uppercase tracking-widest font-bold border transition-all ${
												propertyType === pt
													? "bg-[#DBD6AC] text-[#2F4F4D] border-[#DBD6AC]"
													: "border-[#DBD6AC]/10 text-[#DBD6AC]/40 hover:border-[#DBD6AC]/20"
											}`}
										>
											{pt}
										</button>
									))}
								</div>
							</div>
						</section>

						{/* 6. Amenities & Highlights */}
						<section className="space-y-8 pt-8 border-t border-[#DBD6AC]/10">
							<div className="flex items-center gap-4 text-[#DBD6AC]/20">
								<div className="h-px flex-1 bg-current" />
								<Sparkles size={14} />
								<span className="text-[9px] uppercase tracking-[0.4em] font-bold">
									Amenities &amp; Highlights
								</span>
								<div className="h-px flex-1 bg-current" />
							</div>

							<div className="space-y-3">
								<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
									Amenities
								</label>
								<div className="flex flex-wrap gap-2">
									{amenitiesArray.fields.map(
										(field, index) => (
											<span
												key={field.id}
												className="flex items-center gap-2 bg-black/20 border border-[#DBD6AC]/10 px-3 py-2 text-[10px] uppercase tracking-widest"
											>
												{field.label}
												<X
													size={12}
													className="cursor-pointer text-[#DBD6AC]/40 hover:text-red-400"
													onClick={() =>
														amenitiesArray.remove(
															index,
														)
													}
												/>
											</span>
										),
									)}
								</div>
								<div className="flex gap-2">
									<input
										type="text"
										value={amenityDraft}
										onChange={(e) =>
											setAmenityDraft(e.target.value)
										}
										onKeyDown={(e) => {
											if (e.key === "Enter") {
												e.preventDefault();
												addAmenity();
											}
										}}
										placeholder="e.g. Swimming Pool"
										className="flex-1 bg-black/20 border border-[#DBD6AC]/10 p-3 text-xs text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40"
									/>
									<button
										type="button"
										onClick={addAmenity}
										className="px-4 border border-[#DBD6AC]/10 hover:bg-[#DBD6AC]/10 cursor-pointer"
									>
										<Plus size={14} />
									</button>
								</div>
								{errors.amenities && (
									<FieldError
										message={
											errors.amenities.message ||
											errors.amenities.root?.message
										}
									/>
								)}
							</div>

							<div className="space-y-3">
								<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
									Highlights
								</label>
								<div className="space-y-2">
									{highlightsArray.fields.map(
										(field, index) => (
											<div
												key={field.id}
												className="flex items-center justify-between bg-black/20 border border-[#DBD6AC]/10 px-3 py-2 text-xs"
											>
												{field.text}
												<Trash2
													size={12}
													className="cursor-pointer text-[#DBD6AC]/40 hover:text-red-400"
													onClick={() =>
														highlightsArray.remove(
															index,
														)
													}
												/>
											</div>
										),
									)}
								</div>
								<div className="flex gap-2">
									<input
										type="text"
										value={highlightDraft}
										onChange={(e) =>
											setHighlightDraft(e.target.value)
										}
										onKeyDown={(e) => {
											if (e.key === "Enter") {
												e.preventDefault();
												addHighlight();
											}
										}}
										placeholder="e.g. Verified listing, no hidden fees"
										className="flex-1 bg-black/20 border border-[#DBD6AC]/10 p-3 text-xs text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40"
									/>
									<button
										type="button"
										onClick={addHighlight}
										className="px-4 border border-[#DBD6AC]/10 hover:bg-[#DBD6AC]/10 cursor-pointer"
									>
										<Plus size={14} />
									</button>
								</div>
								{errors.highlights && (
									<FieldError
										message={
											errors.highlights.message ||
											errors.highlights.root?.message
										}
									/>
								)}
							</div>
						</section>

						{/* 7. Neighborhood Insights */}
						<section className="space-y-6 pt-8 border-t border-[#DBD6AC]/10">
							<div className="flex items-center justify-between">
								<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
									Neighborhood Insights
								</label>
								<button
									type="button"
									onClick={() =>
										insightsArray.append({
											title: "",
											subtitle: "",
											distance: "",
											rating: "",
										})
									}
									className="flex items-center gap-1 text-[9px] uppercase tracking-widest text-[#DBD6AC]/60 hover:text-[#DBD6AC] cursor-pointer"
								>
									<Plus size={12} /> Add Row
								</button>
							</div>

							<div className="space-y-4">
								{insightsArray.fields.map((field, index) => (
									<div
										key={field.id}
										className="border border-[#DBD6AC]/10 bg-black/20 p-4 space-y-3 md:space-y-0 md:grid md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_1fr_auto] md:gap-3 items-end"
									>
										<div className="space-y-1">
											<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 md:hidden">
												Title
											</label>
											<input
												{...register(
													`neighborhoodInsights.${index}.title`,
												)}
												placeholder="Central Station"
												className="w-full bg-[#2F4F4D] border border-[#DBD6AC]/10 p-3 text-xs text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40"
											/>
										</div>

										<div className="space-y-1">
											<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 md:hidden">
												Subtitle
											</label>
											<input
												{...register(
													`neighborhoodInsights.${index}.subtitle`,
												)}
												placeholder="Public Transit"
												className="w-full bg-[#2F4F4D] border border-[#DBD6AC]/10 p-3 text-xs text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40"
											/>
										</div>

										<div className="space-y-1">
											<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 md:hidden">
												Distance
											</label>
											<input
												{...register(
													`neighborhoodInsights.${index}.distance`,
												)}
												placeholder="5 min walk"
												className="w-full bg-[#2F4F4D] border border-[#DBD6AC]/10 p-3 text-xs text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40"
											/>
										</div>

										<div className="space-y-1">
											<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 md:hidden">
												Rating
											</label>
											<input
												{...register(
													`neighborhoodInsights.${index}.rating`,
												)}
												placeholder="4.8/5"
												className="w-full bg-[#2F4F4D] border border-[#DBD6AC]/10 p-3 text-xs text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40"
											/>
										</div>

										<div className="flex justify-end md:justify-end">
											<button
												type="button"
												onClick={() => {
													if (
														insightsArray.fields
															.length === 1
													) {
														setValue(
															`neighborhoodInsights.${index}`,
															{
																title: "",
																subtitle: "",
																distance: "",
																rating: "",
															},
															{
																shouldValidate: true,
															},
														);
														return;
													}

													insightsArray.remove(index);
												}}
												className="p-2 text-[#DBD6AC]/40 hover:text-red-400 transition-colors cursor-pointer"
											>
												<Trash2 size={16} />
											</button>
										</div>
									</div>
								))}
							</div>
						</section>

						{/* 8. Agent */}
						<section className="space-y-6 pt-8 border-t border-[#DBD6AC]/10">
							<div className="flex items-center gap-4 text-[#DBD6AC]/20">
								<div className="h-px flex-1 bg-current" />
								<Users size={14} />
								<span className="text-[9px] uppercase tracking-[0.4em] font-bold">
									Assigned Agent
								</span>
								<div className="h-px flex-1 bg-current" />
							</div>

							<div className="grid grid-cols-2 gap-4">
								<Field
									label="Full Name"
									placeholder="e.g. James Okonkwo"
									error={errors.agent?.name?.message}
									{...register("agent.name")}
								/>
								<Field
									label="Role / Title"
									placeholder="e.g. Senior Property Advisor"
									error={errors.agent?.role?.message}
									{...register("agent.role")}
								/>

								<Field
									label="Phone"
									placeholder="e.g. +1-305-555-0192"
									{...register("agent.phone")}
								/>
								<Field
									label="Email"
									placeholder="e.g. agent@kaayarealty.com"
									error={errors.agent?.email?.message}
									{...register("agent.email")}
								/>
							</div>
						</section>

						{/* 9. Extras */}
						<section className="space-y-6 pt-8 border-t border-[#DBD6AC]/10 pb-12">
							<div className="grid grid-cols-1 gap-4">
								<div className="space-y-2">
									<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
										Floor Plan Image
									</label>
									<div className="flex items-start gap-4">
										{floorPlanUrl ? (
											<div className="relative h-24 w-32 border border-[#DBD6AC]/10 bg-black/20 overflow-hidden group">
												<Image
													src={floorPlanUrl}
													alt="Floor Plan"
													fill
													className="object-cover opacity-70"
												/>
												<div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
													<button
														type="button"
														onClick={() => {
															setValue(
																"floorPlanUrl",
																"",
																{
																	shouldValidate: true,
																},
															);
															setValue(
																"floorPlan",
																undefined,
																{
																	shouldValidate: true,
																},
															);
														}}
														title="Remove Floor Plan"
														className="p-2 bg-[#2F4F4D] cursor-pointer"
													>
														<Trash2
															size={14}
															className="text-red-400"
														/>
													</button>
												</div>
											</div>
										) : (
											<div
												onClick={() =>
													floorPlanInputRef.current?.click()
												}
												className="h-24 w-full md:w-1/2 border border-dashed border-[#DBD6AC]/20 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[#DBD6AC]/40 transition-all text-center p-2"
											>
												<Upload
													size={18}
													className="text-[#DBD6AC]/40"
												/>
												<div className="flex flex-col items-center">
													<span className="text-[11px] uppercase tracking-widest text-[#DBD6AC]/40">
														Upload Floor Plan
													</span>
													<span className="text-[10px] text-[#DBD6AC]/30 mt-1">
														(JPG, PNG only)
													</span>
												</div>
											</div>
										)}
										<input
											type="file"
											ref={floorPlanInputRef}
											onChange={handleFloorPlanUpload}
											accept="image/jpeg, image/png"
											className="hidden"
										/>
									</div>
								</div>
							</div>
						</section>
					</div>
				</div>
			</div>
		</div>
	);
};

const FieldError = ({ message }: { message?: string }) => (
	<p className="text-[10px] text-red-400/80 uppercase tracking-widest mt-1">
		{message}
	</p>
);

const Field = ({
	label,
	error,
	...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
	label: string;
	error?: string;
}) => (
	<div className="space-y-2">
		<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
			{label}
		</label>
		<input
			{...props}
			className={`w-full bg-black/20 border p-4 text-xs text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40 ${
				error ? "border-red-500/50" : "border-[#DBD6AC]/10"
			}`}
		/>
		{error && <FieldError message={error} />}
	</div>
);

const ToolbarButton = ({
	active,
	onClick,
	icon,
	title,
}: {
	active?: boolean;
	onClick: () => void;
	icon: React.ReactNode;
	title?: string;
}) => (
	<button
		type="button"
		onClick={onClick}
		title={title}
		className={`p-2 transition-all cursor-pointer ${
			active
				? "bg-[#DBD6AC] text-[#2F4F4D]"
				: "text-[#DBD6AC]/40 hover:text-[#DBD6AC] hover:bg-white/5"
		}`}
	>
		{icon}
	</button>
);

export default AddLandingPageModal;
