"use client";

import { useState, useRef } from "react";
import {
	X,
	Image as ImageIcon,
	MapPin,
	Type,
	AlignLeft,
	Trash2,
	UploadCloud,
	ChevronDown,
	Check,
} from "lucide-react";
import * as Select from "@radix-ui/react-select";
import CustomSelect from "@/components/ui/CustomSelect";

interface AddOpportunityModalProps {
	isOpen: boolean;
	onClose: () => void;
}

const AddOpportunityModal = ({ isOpen, onClose }: AddOpportunityModalProps) => {
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [formData, setFormData] = useState({
		title: "",
		description: "",
		location: "",
		images: [] as File[],
		status: "",
	});

	if (!isOpen) return null;

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files) {
			const newFiles = Array.from(e.target.files);
			setFormData((prev) => ({
				...prev,
				images: [...prev.images, ...newFiles],
			}));
		}
	};

	const removeImage = (index: number) => {
		setFormData((prev) => ({
			...prev,
			images: prev.images.filter((_, i) => i !== index),
		}));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		console.log("Publishing Opportunity:", formData);
		onClose();
	};

	return (
		<div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-[#2F4F4D]/90 backdrop-blur-md font-cormorant text-[#DBD6AC]">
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
							placeholder="e.g. The Sapphire Grand Residences"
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
						{/* Location */}
						<div className="space-y-2">
							<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40 flex items-center gap-2">
								<MapPin size={12} /> Location
							</label>
							<input
								required
								type="text"
								placeholder="e.g. Business Bay, Dubai"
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

						{/* Radix UI Select - Market Status */}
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
							rows={6}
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
							{formData.images.map((file, index) => (
								<div
									key={index}
									className="flex items-center justify-between bg-[#DBD6AC]/10 p-3 border border-[#DBD6AC]/10"
								>
									<div className="flex items-center gap-3 overflow-hidden text-[#DBD6AC]">
										<ImageIcon
											size={14}
											className="flex-shrink-0 opacity-50"
										/>
										<span className="text-[10px] truncate font-mono">
											{file.name}
										</span>
									</div>
									<button
										type="button"
										onClick={() => removeImage(index)}
										className="text-[#DBD6AC]/30 hover:text-red-400 transition-colors"
									>
										<Trash2 size={14} />
									</button>
								</div>
							))}
						</div>
					</div>

					<div className="pt-6">
						<button
							type="submit"
							className="w-full bg-[#DBD6AC] text-[#2F4F4D] py-4 text-[11px] uppercase font-bold tracking-[0.5em] hover:bg-white transition-all duration-500 shadow-2xl cursor-pointer"
						>
							Publish Opportunity
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default AddOpportunityModal;
