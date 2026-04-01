"use client";

import { useState } from "react";
import {
	Plus,
	Pencil,
	Trash2,
	Save,
	X,
	Search,
	Settings as SettingsIcon,
} from "lucide-react";

interface Setting {
	key: string;
	value: string;
}

const Settings = () => {
	const [settings, setSettings] = useState<Setting[]>([
		{ key: "CONTACT_EMAIL", value: "info@kaayaprime.com" },
	]);

	const [search, setSearch] = useState("");
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingIndex, setEditingIndex] = useState<number | null>(null);
	const [form, setForm] = useState<Setting>({ key: "", value: "" });

	const filteredSettings = settings.filter(
		(s) =>
			s.key.toLowerCase().includes(search.toLowerCase()) ||
			s.value.toLowerCase().includes(search.toLowerCase()),
	);

	const openModal = (index: number | null = null) => {
		if (index !== null) {
			setEditingIndex(index);
			setForm(settings[index]);
		} else {
			setEditingIndex(null);
			setForm({ key: "", value: "" });
		}
		setIsModalOpen(true);
	};

	const handleSave = () => {
		if (!form.key.trim()) return;
		if (editingIndex !== null) {
			const updated = [...settings];
			updated[editingIndex] = form;
			setSettings(updated);
		} else {
			setSettings([...settings, form]);
		}
		setIsModalOpen(false);
	};

	const handleDelete = (index: number) => {
		setSettings(settings.filter((_, i) => i !== index));
	};

	return (
		<div className="bg-[#2F4F4D] -m-4 min-h-screen text-[#DBD6AC] font-cormorant overflow-x-hidden flex flex-col">
			{/* --- TOP BAR --- */}
			<div className="grid grid-cols-[auto_1fr] border-b border-[#DBD6AC]/20 sticky top-0 bg-[#2F4F4D] z-50 shrink-0">
				{/* --- TITLE COLUMN --- */}
				<div className="h-16 flex items-center justify-center px-4 md:px-8 w-32 md:w-64 border-r border-[#DBD6AC]/20 bg-[#DBD6AC] text-[#2F4F4D]">
					<h1 className="text-[10px] md:text-xl font-bold tracking-[0.2em] uppercase whitespace-nowrap">
						Settings
					</h1>
				</div>

				{/* --- SEARCH COLUMN --- */}
				<div className="relative h-16 flex items-center group/search">
					<Search
						className="absolute left-4 md:left-6 text-[#DBD6AC]/50 group-focus-within/search:text-[#DBD6AC] transition-colors"
						size={16}
					/>
					<input
						type="text"
						placeholder="SEARCH..."
						className="w-full h-full bg-transparent pl-12 md:pl-16 pr-4 outline-none text-[#DBD6AC] placeholder:text-[#DBD6AC]/30 uppercase text-[9px] md:text-[10px] tracking-[0.2em] focus:bg-[#DBD6AC]/5"
						onChange={(e) => setSearch(e.target.value)}
					/>
				</div>
			</div>

			{/* --- CONTENT --- */}
			<div className="p-6 md:p-10 flex-1 overflow-y-auto">
				<div className="max-w-6xl mx-auto space-y-8">
					<div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DBD6AC]/10 pb-6">
						<div>
							<p className="text-[10px] uppercase tracking-[0.4em] text-[#DBD6AC]/50 mb-2 font-sans">
								Configuration
							</p>
							<h2 className="text-3xl md:text-4xl font-light italic">
								Global Variables
							</h2>
						</div>
						<button
							onClick={() => openModal()}
							className="flex items-center justify-center gap-2 bg-[#DBD6AC] text-[#2F4F4D] px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-all group cursor-pointer"
						>
							<Plus
								size={14}
								className="group-hover:rotate-90 transition-transform"
							/>
							Add Setting
						</button>
					</div>

					{/* --- MOBILE CARD VIEW (Visible on small screens, hidden on md+) --- */}
					<div className="grid grid-cols-1 gap-4 md:hidden">
						{filteredSettings.map((setting, index) => (
							<div
								key={setting.key}
								className="bg-[#DBD6AC]/5 border border-[#DBD6AC]/10 p-5 space-y-4 backdrop-blur-sm"
							>
								<div className="flex justify-between items-start">
									<div className="space-y-1">
										<p className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40">
											Key
										</p>
										<code className="text-xs font-mono text-[#DBD6AC] bg-[#DBD6AC]/10 px-2 py-1 rounded">
											{setting.key}
										</code>
									</div>
									<div className="flex gap-2">
										<button
											onClick={() => openModal(index)}
											className="p-2 text-[#DBD6AC]/60 border border-[#DBD6AC]/20 hover:bg-[#DBD6AC] hover:text-[#2F4F4D] transition-all"
										>
											<Pencil size={14} />
										</button>
										<button
											onClick={() => handleDelete(index)}
											className="p-2 text-red-400/50 border border-red-500/20 hover:bg-red-500/40 hover:text-white transition-all"
										>
											<Trash2 size={14} />
										</button>
									</div>
								</div>
								<div className="space-y-1">
									<p className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40">
										Value
									</p>
									<p className="text-sm text-[#DBD6AC]/80 font-sans break-all">
										{setting.value}
									</p>
								</div>
							</div>
						))}
					</div>

					{/* --- DESKTOP TABLE VIEW (Hidden on small screens, visible on md+) --- */}
					<div className="hidden md:block border border-[#DBD6AC]/10 bg-[#DBD6AC]/5 backdrop-blur-sm overflow-x-auto">
						<table className="w-full border-collapse">
							<thead>
								<tr className="text-[#DBD6AC]/40 text-[9px] uppercase tracking-[0.3em] border-b border-[#DBD6AC]/10">
									<th className="text-left p-6 font-bold">
										Key
									</th>
									<th className="text-left p-6 font-bold">
										Value
									</th>
									<th className="text-right p-6 font-bold">
										Actions
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-[#DBD6AC]/5">
								{filteredSettings.map((setting, index) => (
									<tr
										key={setting.key}
										className="group hover:bg-[#DBD6AC]/5 transition-colors"
									>
										<td className="p-6">
											<code className="text-xs font-mono text-[#DBD6AC] bg-[#DBD6AC]/10 px-2 py-1 rounded">
												{setting.key}
											</code>
										</td>
										<td className="p-6 text-sm text-[#DBD6AC]/80 font-sans max-w-md truncate">
											{setting.value}
										</td>
										<td className="p-6">
											<div className="flex items-center justify-end gap-2">
												<button
													onClick={() =>
														openModal(index)
													}
													className="flex items-center gap-2 px-3 py-2 text-[9px] uppercase tracking-widest font-bold border border-[#DBD6AC]/20 text-[#DBD6AC]/60 hover:text-[#2F4F4D] hover:bg-[#DBD6AC] transition-all cursor-pointer"
												>
													<Pencil size={12} /> Edit
												</button>
												<button
													onClick={() =>
														handleDelete(index)
													}
													className="flex items-center gap-2 px-3 py-2 text-[9px] uppercase tracking-widest font-bold border border-red-500/20 text-red-400/50 hover:text-white hover:bg-red-500/40 transition-all cursor-pointer"
												>
													<Trash2 size={12} /> Delete
												</button>
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</div>

			{/* --- MODAL --- */}
			{isModalOpen && (
				<div className="fixed inset-0 z-9999 flex items-center justify-center p-4">
					{/* Overlay - now a separate sibling to avoid nesting issues */}
					<div
						className="absolute inset-0 bg-[#2F4F4D]/90 backdrop-blur-md cursor-pointer"
						onClick={() => setIsModalOpen(false)}
					/>

					{/* Modal Container */}
					<div
						onClick={(e) => e.stopPropagation()} // Prevents clicks inside modal from closing it
						className="relative z-10 bg-[#2F4F4D] border border-[#DBD6AC]/30 w-full max-w-lg p-8 shadow-2xl overflow-hidden"
					>
						{/* Decorative Icon */}
						<SettingsIcon className="absolute -top-10 -right-10 text-[#DBD6AC]/5 w-40 h-40 pointer-events-none" />

						<div className="flex justify-between items-start mb-8">
							<div>
								<p className="text-[9px] uppercase tracking-[0.4em] text-[#DBD6AC]/50 mb-1">
									Entry Editor
								</p>
								<h2 className="text-2xl italic font-light text-[#DBD6AC]">
									{editingIndex !== null
										? "Modify Configuration"
										: "New Environment Key"}
								</h2>
							</div>

							{/* The Close Button */}
							<button
								type="button"
								onClick={(e) => {
									e.preventDefault();
									e.stopPropagation();
									setIsModalOpen(false);
								}}
								className="relative z-100 p-2 -mr-2 text-[#DBD6AC]/50 hover:text-[#DBD6AC] hover:bg-[#DBD6AC]/10 transition-all cursor-pointer rounded-none border border-transparent hover:border-[#DBD6AC]/20"
								aria-label="Close modal"
							>
								<X size={20} />
							</button>
						</div>

						<div className="space-y-6 relative">
							<div className="space-y-2">
								<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 ml-1">
									Key Identifier
								</label>
								<input
									placeholder="e.g. API_ENDPOINT"
									value={form.key}
									onChange={(e) =>
										setForm({
											...form,
											key: e.target.value
												.toUpperCase()
												.replace(/\s/g, "_"),
										})
									}
									className="w-full bg-black/20 border border-[#DBD6AC]/10 p-4 text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40 transition-all font-mono text-sm"
								/>
							</div>

							<div className="space-y-2">
								<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 ml-1">
									Value String
								</label>
								<textarea
									placeholder="Enter configuration value..."
									rows={4}
									value={form.value}
									onChange={(e) =>
										setForm({
											...form,
											value: e.target.value,
										})
									}
									className="w-full bg-black/20 border border-[#DBD6AC]/10 p-4 text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40 transition-all text-sm font-sans"
								/>
							</div>

							<button
								onClick={handleSave}
								className="flex items-center justify-center gap-3 w-full bg-[#DBD6AC] text-[#2F4F4D] py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white transition-all shadow-xl cursor-pointer"
							>
								<Save size={16} />
								Save Changes
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default Settings;
