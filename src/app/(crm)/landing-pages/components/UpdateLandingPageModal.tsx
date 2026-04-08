"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import {
	X,
	Save,
	Bold,
	Italic,
	List,
	Settings,
	Activity,
	Heading1,
	Heading2,
	Heading3,
	Link,
	FileText,
} from "lucide-react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect } from "react";
import CustomSelect from "@/components/ui/CustomSelect";
import {
	useOpportunityOptions,
	useUpdateLandingPage,
} from "@/queries/landing.query";

// ─── Schema ────────────────────────────────────────────────────────────────────

const landingPageSchema = z.object({
	title: z.string().min(1, "Title is required"),
	slug: z
		.string()
		.min(1, "Slug is required")
		.regex(
			/^[a-z0-9]+(?:-[a-z0-9]+)*$/,
			"Slug must be lowercase, alphanumeric, and hyphen-separated",
		),
	content: z
		.string()
		.min(1, "Content is required")
		.refine((val) => val !== "<p></p>", { message: "Content is required" }),
	formType: z.enum(["CONTACT", "CONSULTATION", "DOWNLOAD", "NONE"]),
	status: z.enum(["PUBLISHED", "DRAFT", "DISABLED"]),
	opportunity: z.string().optional(),
});

type LandingPageFormValues = z.infer<typeof landingPageSchema>;

// ─── Props ──────────────────────────────────────────────────────────────────────

interface UpdateLandingPageProps {
	isOpen: boolean;
	onClose: () => void;
	data: (LandingPageFormValues & { id: string }) | null;
}

// ─── Component ─────────────────────────────────────────────────────────────────

const UpdateLandingPageModal = ({
	isOpen,
	onClose,
	data,
}: UpdateLandingPageProps) => {
	const {
		register,
		handleSubmit,
		setValue,
		control,
		reset,
		formState: { errors },
	} = useForm<LandingPageFormValues>({
		resolver: zodResolver(landingPageSchema),
		defaultValues: {
			title: "",
			slug: "",
			content: "",
			formType: "NONE",
			status: "DRAFT",
		},
	});

	const { data: opportunities, isLoading } = useOpportunityOptions();
	const { mutate: updateLandingPageMutate, isPending } =
		useUpdateLandingPage();

	const opportunityTitles = opportunities?.map((op) => op.title) ?? [];

	const status = useWatch({ control, name: "status" });
	const formType = useWatch({ control, name: "formType" });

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
				placeholder: "Compose your landing page narrative...",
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

	useEffect(() => {
		if (!data || !editor) return;

		reset({
			title: data.title,
			slug: data.slug,
			content: data.content,
			formType: data.formType,
			status: data.status,
			opportunity: data.opportunity || "",
		});

		editor.commands.setContent(data.content || "");
	}, [data, editor, reset]);

	// Auto-generate slug from title
	const handleTitleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		register("title").onChange(e);
		const generated = e.target.value
			.toLowerCase()
			.trim()
			.replace(/[^a-z0-9\s-]/g, "")
			.replace(/\s+/g, "-")
			.replace(/-+/g, "-");
		setValue("slug", generated, { shouldValidate: false });
		// auto-resize
		e.target.style.height = "auto";
		e.target.style.height = e.target.scrollHeight + "px";
	};

	const handleClose = () => {
		reset();
		editor?.commands.clearContent();
		onClose();
	};

	const onSubmit = (form: LandingPageFormValues) => {
		if (!data?.id) return;

		updateLandingPageMutate(
			{
				id: data.id,
				data: {
					title: form.title,
					content: form.content,
					slug: form.slug,
					formType: form.formType,
					status: form.status,
					opportunity: form.opportunity || undefined,
				},
			},
			{
				onSuccess: () => {
					handleClose();
				},
			},
		);
	};

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-100 flex items-center justify-center p-4">
			<div
				className="absolute inset-0 bg-[#2F4F4D]/98 backdrop-blur-md"
				onClick={handleClose}
			/>

			<div className="relative w-full max-w-4xl max-h-[90vh] bg-[#2F4F4D] border border-[#DBD6AC]/20 flex flex-col overflow-hidden shadow-2xl">
				{/* ── HEADER ── */}
				<div className="flex items-center justify-between px-6 py-4 border-b border-[#DBD6AC]/10 bg-black/10 shrink-0">
					<div className="flex items-center gap-3">
						<div
							className={`w-1.5 h-1.5 rounded-full ${
								status === "PUBLISHED"
									? "bg-emerald-400 animate-pulse"
									: status === "DISABLED"
										? "bg-red-400/60"
										: "bg-[#DBD6AC]/40"
							}`}
						/>
						<h2 className="text-[10px] font-bold uppercase  tracking-[0.2em] md:tracking-[0.3em] text-[#DBD6AC]">
							Update Landing Page
						</h2>
					</div>
					<div className="flex items-center gap-3">
						<button
							onClick={handleSubmit(onSubmit)}
							disabled={isPending}
							className="flex items-center gap-2 bg-[#DBD6AC] text-[#2F4F4D] px-5 py-2 text-[9px] font-bold uppercase tracking-widest hover:bg-white transition-all active:scale-95 cursor-pointer disabled:opacity-50"
						>
							<Save size={12} />
							<span className="hidden md:block">
								{isPending ? "Updating..." : "Update Page"}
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

				{/* ── SCROLLABLE CONTENT ── */}
				<div className="flex-1 overflow-y-auto custom-scrollbar">
					<div className="max-w-2xl mx-auto py-12 px-6 space-y-16">
						{/* 1. Title */}
						<section className="space-y-2">
							<label className="text-[9px] uppercase tracking-[0.2em] text-[#DBD6AC]/40 font-bold">
								Page Title
							</label>
							<textarea
								rows={3}
								{...register("title")}
								onChange={handleTitleChange}
								placeholder="ENTER PAGE TITLE..."
								className={`w-full bg-transparent text-2xl md:text-3xl font-bold tracking-tighter text-[#DBD6AC] outline-none placeholder:text-[#DBD6AC]/10 resize-y leading-tight line-clamp-3 overflow-visible border-b pb-1 ${
									errors.title
										? "border-red-500/50"
										: "border-transparent"
								}`}
							/>
							{errors.title && (
								<FieldError message={errors.title.message} />
							)}
						</section>

						{/* 2. Slug */}
						<section className="space-y-2">
							<label className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#DBD6AC]/40 font-bold">
								<Link size={10} />
								URL Slug
							</label>
							<div
								className={`flex items-center bg-black/20 border ${
									errors.slug
										? "border-red-500/50"
										: "border-[#DBD6AC]/10"
								} focus-within:border-[#DBD6AC]/40 transition-colors`}
							>
								<input
									type="text"
									{...register("slug")}
									className="flex-1 bg-transparent px-4 py-3 text-xs text-[#DBD6AC] outline-none font-mono"
									placeholder="your-page-slug"
								/>
							</div>
							{errors.slug && (
								<FieldError message={errors.slug.message} />
							)}
						</section>

						{/* 3. Content Editor */}
						<section className="space-y-6 pt-8 border-t border-[#DBD6AC]/10">
							<label className="text-[9px] uppercase tracking-[0.2em] text-[#DBD6AC]/40 font-bold">
								Page Content
							</label>

							{/* Toolbar */}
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
								.tiptap-lp h1 { font-size: 2em; font-weight: 700; color: #DBD6AC; margin: 0.75em 0 0.25em; line-height: 1.2; }
								.tiptap-lp h2 { font-size: 1.5em; font-weight: 700; color: #DBD6AC; margin: 0.75em 0 0.25em; line-height: 1.3; }
								.tiptap-lp h3 { font-size: 1.2em; font-weight: 700; color: #DBD6AC; margin: 0.75em 0 0.25em; line-height: 1.4; }
								.tiptap-lp ul { list-style-type: disc; padding-left: 1.5em; margin: 0.5em 0; }
								.tiptap-lp ul li { margin: 0.2em 0; color: rgba(219, 214, 172, 0.8); }
								.tiptap-lp p.is-editor-empty:first-child::before { color: rgba(219, 214, 172, 0.25); content: attr(data-placeholder); float: left; height: 0; pointer-events: none; }
							`}</style>

							<div
								className={`tiptap-lp border ${
									errors.content
										? "border-red-500/30"
										: "border-transparent"
								}`}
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
									Page Settings
								</span>
								<div className="h-px flex-1 bg-current" />
							</div>

							<div className="grid grid-cols-1 gap-10">
								{/* Linked Opportunity */}
								<div className="space-y-4">
									<Controller
										control={control}
										name="opportunity"
										render={({ field }) => (
											<CustomSelect
												label="Linked Opportunity"
												value={
													opportunities?.find(
														(op) =>
															op._id ===
															field.value,
													)?.title
												}
												onChange={(selectedTitle) => {
													const selected =
														opportunities?.find(
															(op) =>
																op.title ===
																selectedTitle,
														);
													field.onChange(
														selected?._id || "",
													);
												}}
												options={opportunityTitles}
												placeholder={
													isLoading
														? "Loading opportunities..."
														: "Select opportunity"
												}
											/>
										)}
									/>
								</div>

								{/* Visibility Status */}
								<div className="space-y-4">
									<label className="flex items-center gap-2 text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
										<Activity size={10} /> Visibility Status
									</label>
									<div className="flex gap-2">
										{(
											[
												"DRAFT",
												"PUBLISHED",
												"DISABLED",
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

								{/* Form Type */}
								<div className="space-y-4">
									<label className="flex items-center gap-2 text-[9px] uppercase tracking-widest text-[#DBD6AC]/40 font-bold">
										<FileText size={10} /> Form Type
									</label>
									<div className="grid grid-cols-2 md:grid-cols-4 gap-2">
										{(
											[
												"NONE",
												"CONTACT",
												"CONSULTATION",
												"DOWNLOAD",
											] as const
										).map((f) => (
											<button
												key={f}
												type="button"
												onClick={() =>
													setValue("formType", f)
												}
												className={`py-3 text-[9px] uppercase tracking-widest font-bold border transition-all ${
													formType === f
														? "bg-[#DBD6AC] text-[#2F4F4D] border-[#DBD6AC]"
														: "border-[#DBD6AC]/10 text-[#DBD6AC]/40 hover:border-[#DBD6AC]/20"
												}`}
											>
												{f}
											</button>
										))}
									</div>
									{/* Contextual hint */}
									{formType !== "NONE" && (
										<p className="text-[9px] text-[#DBD6AC]/30 uppercase tracking-widest">
											{formType === "CONTACT" &&
												"A contact form will be appended to this page."}
											{formType === "CONSULTATION" &&
												"A booking / scheduling form will be appended to this page."}
											{formType === "DOWNLOAD" &&
												"A gated download form will be appended to this page."}
										</p>
									)}
								</div>
							</div>
						</section>
					</div>
				</div>
			</div>
		</div>
	);
};

// ─── Sub-components ─────────────────────────────────────────────────────────────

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

export default UpdateLandingPageModal;
