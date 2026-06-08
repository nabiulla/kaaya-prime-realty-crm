"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import {
	X,
	Save,
	Upload,
	Bold,
	Italic,
	List,
	Image as ImageIcon,
	Settings,
	Activity,
	Heading1,
	Heading2,
	Heading3,
} from "lucide-react";
import { useState, useRef } from "react";
import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateBlog } from "@/queries/blogs.query";

const categories = [
	"Architecture",
	"Interior Design",
	"Market Trends",
	"Luxury Lifestyle",
] as const;

type Category = (typeof categories)[number];

const blogSchema = z.object({
	title: z.string().min(1, "Title is required"),
	metaTitle: z.string().min(1, "Meta title is required"),
	metaDescription: z.string().min(1, "Meta description is required"),
	status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
	category: z.enum(categories),
	content: z
		.string()
		.min(1, "Content is required")
		.refine((val) => val !== "<p></p>", { message: "Content is required" }),
	image: z
		.instanceof(File, { message: "Cover image is required" })
		.refine((f) => f.size > 0, { message: "Cover image is required" }),
});

type BlogFormValues = z.infer<typeof blogSchema>;

interface AddBlogModalProps {
	isOpen: boolean;
	onClose: () => void;
}

const AddBlogModal = ({ isOpen, onClose }: AddBlogModalProps) => {
	const [imagePreview, setImagePreview] = useState<string | null>(null);
	const fileInputRef = useRef<HTMLInputElement>(null);

	const {
		register,
		handleSubmit,
		setValue,
		control,
		reset,
		formState: { errors },
	} = useForm<BlogFormValues>({
		resolver: zodResolver(blogSchema),
		defaultValues: {
			title: "",
			metaTitle: "",
			metaDescription: "",
			status: "DRAFT",
			category: "Architecture",
			content: "",
		},
	});

	const { mutate: createBlog, isPending } = useCreateBlog();

	const category = useWatch({ control, name: "category" });
	const status = useWatch({ control, name: "status" });

	const editor = useEditor({
		extensions: [
			StarterKit.configure({
				heading: {
					levels: [1, 2, 3],
					HTMLAttributes: { class: "font-bold text-[#DBD6AC]" },
				},
				bulletList: { HTMLAttributes: { class: "list-disc pl-6" } },
				listItem: { HTMLAttributes: { class: "text-[#DBD6AC]/80" } },
			}),
			Placeholder.configure({
				placeholder: "Begin your architectural story...",
			}),
		],
		content: "",
		immediatelyRender: false,
		editorProps: {
			attributes: {
				class: "prose prose-invert max-w-none focus:outline-none min-h-[300px] text-[#DBD6AC]/80 font-sans leading-relaxed",
			},
		},
		onUpdate: ({ editor }) => {
			setValue("content", editor.getHTML(), { shouldValidate: true });
		},
	});

	const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (file) {
			setValue("image", file, { shouldValidate: true });
			const reader = new FileReader();
			reader.onloadend = () => setImagePreview(reader.result as string);
			reader.readAsDataURL(file);
		}
	};

	const handleClose = () => {
		reset();
		editor?.commands.clearContent();
		setImagePreview(null);
		if (fileInputRef.current) fileInputRef.current.value = "";
		onClose();
	};

	const onSubmit = (data: BlogFormValues) => {
		const formData = new FormData();

		formData.append("title", data.title);
		formData.append("content", data.content);
		formData.append("metaTitle", data.metaTitle);
		formData.append("metaDescription", data.metaDescription);
		formData.append("status", data.status);
		formData.append("category", data.category);

		if (data.image) {
			formData.append("image", data.image);
		}

		createBlog(formData, {
			onSuccess: () => {
				handleClose();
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
								status === "PUBLISHED"
									? "bg-emerald-400 animate-pulse"
									: status === "ARCHIVED"
										? "bg-amber-400/60"
										: "bg-[#DBD6AC]/40"
							}`}
						/>
						<h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#DBD6AC]">
							New Post
						</h2>
					</div>
					<div className="flex items-center gap-3">
						<button
							onClick={() => handleSubmit(onSubmit)()}
							disabled={isPending}
							className="flex items-center gap-2 bg-[#DBD6AC] text-[#2F4F4D] px-5 py-2 text-[9px] font-bold uppercase tracking-widest hover:bg-white transition-all active:scale-95 cursor-pointer disabled:opacity-50"
						>
							<Save size={12} />
							<span className="hidden md:block">
								{isPending ? "Saving..." : "Save Post"}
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
					<div className="max-w-2xl mx-auto py-12 px-6 space-y-16">
						{/* 1. Cover Image */}
						<section className="space-y-4">
							<label className="text-[9px] uppercase tracking-[0.2em] text-[#DBD6AC]/40 font-bold">
								Cover Image
							</label>
							<div
								onClick={() => fileInputRef.current?.click()}
								className={`relative h-42 md:h-62 w-full border bg-black/20 flex flex-col items-center justify-center cursor-pointer group hover:border-[#DBD6AC]/30 transition-all overflow-hidden ${
									errors.image
										? "border-red-500/50"
										: "border-[#DBD6AC]/10"
								}`}
							>
								{imagePreview ? (
									<>
										<Image
											src={imagePreview}
											alt="Preview"
											fill
											className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
										/>
										<div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
											<Upload
												size={20}
												className="text-[#DBD6AC]"
											/>
										</div>
									</>
								) : (
									<div className="flex flex-col items-center gap-2">
										<ImageIcon
											size={24}
											className="text-[#DBD6AC]/20 h-12"
										/>
										<span className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40">
											Upload Cover Image
										</span>
									</div>
								)}
								<input
									type="file"
									ref={fileInputRef}
									onChange={handleImageChange}
									accept="image/*"
									className="hidden"
								/>
							</div>
							{errors.image && (
								<FieldError message={errors.image.message} />
							)}
						</section>

						{/* 2. Title */}
						<section className="space-y-2">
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
								placeholder="ENTER TITLE..."
								className={`w-full bg-transparent text-2xl md:text-4xl font-bold tracking-tighter text-[#DBD6AC] outline-none placeholder:text-[#DBD6AC]/10 resize-y leading-tight overflow-visible border-b pb-1 ${
									errors.title
										? "border-red-500/50"
										: "border-transparent"
								}`}
							/>
							{errors.title && (
								<FieldError message={errors.title.message} />
							)}
						</section>

						{/* 3. Editor */}
						<section className="space-y-6 pt-8 border-t border-[#DBD6AC]/10">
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
								.tiptap-editor h1 { font-size: 2em; font-weight: 700; color: #DBD6AC; margin: 0.75em 0 0.25em; line-height: 1.2; }
								.tiptap-editor h2 { font-size: 1.5em; font-weight: 700; color: #DBD6AC; margin: 0.75em 0 0.25em; line-height: 1.3; }
								.tiptap-editor h3 { font-size: 1.2em; font-weight: 700; color: #DBD6AC; margin: 0.75em 0 0.25em; line-height: 1.4; }
								.tiptap-editor ul { list-style-type: disc; padding-left: 1.5em; margin: 0.5em 0; }
								.tiptap-editor ul li { margin: 0.2em 0; color: rgba(219, 214, 172, 0.8); }
								.tiptap-editor p.is-editor-empty:first-child::before { color: rgba(219, 214, 172, 0.25); content: attr(data-placeholder); float: left; height: 0; pointer-events: none; }
							`}</style>

							<div
								className={`tiptap-editor border ${errors.content ? "border-red-500/30" : "border-transparent"}`}
							>
								<EditorContent editor={editor} />
							</div>
							{errors.content && (
								<FieldError message={errors.content.message} />
							)}
						</section>

						{/* 4. Settings */}
						<section className="pt-16 space-y-12 pb-12">
							<div className="flex items-center gap-4 text-[#DBD6AC]/20">
								<div className="h-px flex-1 bg-current" />
								<Settings size={14} />
								<span className="text-[9px] uppercase tracking-[0.4em] font-bold">
									Post Settings
								</span>
								<div className="h-px flex-1 bg-current" />
							</div>

							<div className="grid grid-cols-1 gap-10">
								{/* Category */}
								<div className="space-y-4">
									<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
										Category
									</label>

									<div className="grid grid-cols-2 gap-2">
										{categories.map((cat) => (
											<button
												key={cat}
												type="button"
												onClick={() =>
													setValue("category", cat)
												}
												className={`py-3 text-[9px] uppercase tracking-widest font-bold border transition-all ${
													category === cat
														? "bg-[#DBD6AC] text-[#2F4F4D] border-[#DBD6AC]"
														: "border-[#DBD6AC]/10 text-[#DBD6AC]/40 hover:border-[#DBD6AC]/20"
												}`}
											>
												{cat}
											</button>
										))}
									</div>
								</div>

								{/* Status */}
								<div className="space-y-4">
									<label className="flex items-center gap-2 text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
										<Activity size={10} /> Visibility Status
									</label>
									<div className="flex gap-2">
										{(
											[
												"DRAFT",
												"PUBLISHED",
												"ARCHIVED",
											] as const
										).map((s) => (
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

								{/* SEO */}
								<div className="space-y-6">
									<div className="space-y-2">
										<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
											Meta Title
										</label>
										<input
											type="text"
											{...register("metaTitle")}
											className={`w-full bg-black/20 border p-4 text-xs text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40 ${
												errors.metaTitle
													? "border-red-500/50"
													: "border-[#DBD6AC]/10"
											}`}
											placeholder="SEO Page Title..."
										/>
										{errors.metaTitle && (
											<FieldError
												message={
													errors.metaTitle.message
												}
											/>
										)}
									</div>

									<div className="space-y-2">
										<label className="text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
											Meta Description
										</label>
										<textarea
											rows={3}
											{...register("metaDescription")}
											className={`w-full bg-black/20 border p-4 text-xs text-[#DBD6AC] outline-none focus:border-[#DBD6AC]/40 resize-none ${
												errors.metaDescription
													? "border-red-500/50"
													: "border-[#DBD6AC]/10"
											}`}
											placeholder="Search engine snippet..."
										/>
										{errors.metaDescription && (
											<FieldError
												message={
													errors.metaDescription
														.message
												}
											/>
										)}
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

export default AddBlogModal;
