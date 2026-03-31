"use client";

import { useState, useRef, useEffect } from "react";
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

interface UpdateOpportunityModalProps {
	isOpen: boolean;
	onClose: () => void;
	opportunity: Opportunity | null;
}

const UpdateOpportunityModal = ({
	isOpen,
	onClose,
	opportunity,
}: UpdateOpportunityModalProps) => {
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [formData, setFormData] = useState(() => ({
		title: opportunity?.title ?? "",
		description: opportunity?.description ?? "",
		location: opportunity?.location ?? "",
		status: opportunity?.status ?? "",
		existingImages: opportunity?.images ?? [],
		newImages: [] as File[],
	}));

	if (!isOpen || !opportunity) return null;

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files) {
			const files = Array.from(e.target.files);
			setFormData((prev) => ({
				...prev,
				newImages: [...prev.newImages, ...files],
			}));
		}
	};

	const removeExistingImage = (url: string) => {
		setFormData((prev) => ({
			...prev,
			existingImages: prev.existingImages.filter((img) => img !== url),
		}));
	};

	const removeNewImage = (index: number) => {
		setFormData((prev) => ({
			...prev,
			newImages: prev.newImages.filter((_, i) => i !== index),
		}));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		// Construct final payload
		const updatedData = {
			id: opportunity._id,
			...formData,
		};
		console.log("Updating Asset:", updatedData);
		onClose();
	};

	return (
		<div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-[#2F4F4D]/90 backdrop-blur-md font-cormorant text-[#DBD6AC]">
			<div className="bg-[#2F4F4D] border border-[#DBD6AC]/30 w-full max-w-2xl max-h-[90vh] overflow-hidden relative shadow-2xl flex flex-col">
				{/* Header */}
				<div className="p-6 border-b border-[#DBD6AC]/20 flex justify-between items-center bg-[#DBD6AC] text-[#2F4F4D]">
					<div>
						<h2 className="text-xl font-bold uppercase tracking-[0.2em]">
							Update Asset
						</h2>
						<p className="text-[10px] uppercase tracking-widest opacity-70 font-sans font-bold">
							Modifying: {opportunity._id}
						</p>
					</div>
					<button
						onClick={onClose}
						className="hover:rotate-90 transition-transform duration-300 p-2 cursor-pointer"
					>
						<X size={20} />
					</button>
				</div>

				{/* Form Body */}
				<form
					onSubmit={handleSubmit}
					className="p-8 overflow-y-auto custom-scrollbar space-y-8"
				>
					{/* Title */}
					<div className="space-y-2">
						<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
							<Type size={12} /> Project Title
						</label>
						<input
							required
							type="text"
							className="w-full bg-transparent border-b border-[#DBD6AC]/20 py-2 text-[#DBD6AC] outline-none focus:border-[#DBD6AC] transition-colors uppercase tracking-widest text-sm"
							value={formData.title}
							onChange={(e) =>
								setFormData({
									...formData,
									title: e.target.value,
								})
							}
						/>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						<div className="space-y-2">
							<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
								<MapPin size={12} /> Location
							</label>
							<input
								required
								type="text"
								className="w-full bg-transparent border-b border-[#DBD6AC]/20 py-2 text-[#DBD6AC] outline-none focus:border-[#DBD6AC] transition-colors text-sm italic"
								value={formData.location}
								onChange={(e) =>
									setFormData({
										...formData,
										location: e.target.value,
									})
								}
							/>
						</div>

						<CustomSelect
							label="Market Status"
							value={formData.status}
							onChange={(value) =>
								setFormData({ ...formData, status: value })
							}
							options={[
								"Active",
								"Upcoming",
								"Under Review",
								"Sold Out",
							]}
							placeholder="Select Status"
						/>
					</div>

					{/* Description */}
					<div className="space-y-2">
						<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
							<AlignLeft size={12} /> Project Description
						</label>
						<textarea
							required
							rows={4}
							className="w-full bg-[#DBD6AC]/5 border border-[#DBD6AC]/20 p-4 text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/50 transition-colors text-sm font-sans italic resize-y"
							value={formData.description}
							onChange={(e) =>
								setFormData({
									...formData,
									description: e.target.value,
								})
							}
						/>
					</div>

					{/* Image Management */}
					<div className="space-y-4">
						<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
							<ImageIcon size={12} /> Gallery Management
						</label>

						{/* Existing Images Grid */}
						{formData.existingImages.length > 0 && (
							<div className="grid grid-cols-4 gap-2 mb-4">
								{formData.existingImages.map((url, idx) => (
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
							{formData.newImages.map((file, index) => (
								<div
									key={index}
									className="flex items-center justify-between bg-[#DBD6AC]/5 p-2 border border-[#DBD6AC]/10"
								>
									<span className="text-[10px] truncate font-mono opacity-60">
										{file.name} (New)
									</span>
									<button
										type="button"
										onClick={() => removeNewImage(index)}
										className="text-red-400/50 hover:text-red-400"
									>
										<Trash2 size={12} />
									</button>
								</div>
							))}
						</div>
					</div>

					<div className="pt-4">
						<button
							type="submit"
							className="w-full bg-[#DBD6AC] text-[#2F4F4D] py-4 text-[11px] uppercase font-bold tracking-[0.5em] hover:bg-white transition-all duration-500 shadow-2xl"
						>
							Save Changes
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default UpdateOpportunityModal;
