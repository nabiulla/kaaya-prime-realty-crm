import { Mail, Phone, User, MapPin, FileText, Download } from "lucide-react";
import { format, parseISO } from "date-fns";
import type { Career } from "@/api/career.api";

export const MobileCareers = ({
	careers,
	onDelete,
}: {
	careers: Career[];
	onDelete: (id: string) => void;
}) => (
	<div className="flex flex-col gap-4 bg-[#2F4F4D]">
		{careers.map((career) => (
			<div
				key={career._id}
				className="border border-[#DBD6AC]/20 flex flex-col bg-[#DBD6AC]/5"
			>
				{/* Header */}
				<div className="h-12 border-b border-[#DBD6AC]/20 flex items-center justify-between px-4 bg-[#DBD6AC] text-[#2F4F4D]">
					<div className="flex items-center gap-2">
						<User size={14} />
						<span className="font-bold uppercase tracking-widest text-xs">
							{career.fullName}
						</span>
					</div>

					<span className="text-[9px] opacity-70 font-sans font-bold">
						{career.createdAt
							? format(parseISO(career.createdAt), "MM/dd/yy")
							: "--/--/--"}
					</span>
				</div>

				{/* Info Grid */}
				<div className="flex border-b border-[#DBD6AC]/10">
					{/* Contact */}
					<div className="flex-1 border-r border-[#DBD6AC]/10 h-14 flex flex-col justify-center items-center text-[10px] space-y-0.5 px-2">
						<div className="flex items-center gap-1 max-w-full">
							<Mail size={10} />
							<span className="truncate">{career.email}</span>
						</div>

						<div className="flex items-center gap-1">
							<Phone size={10} />
							{career.phone}
						</div>
					</div>

					{/* Location */}
					<div className="flex-1 h-14 flex flex-col justify-center items-center text-[10px]">
						<span className="text-[#DBD6AC] opacity-50 uppercase text-[8px] mb-0.5 tracking-tighter flex items-center gap-1">
							<MapPin size={8} />
							Location
						</span>

						<span className="font-bold uppercase text-center px-2">
							{career.location}
						</span>
					</div>
				</div>

				{/* CV */}
				<div className="h-14 flex flex-col items-center justify-center p-4">
					<span className="text-[#DBD6AC] opacity-50 uppercase text-[8px] mb-1 tracking-tighter">
						Attached Resume
					</span>

					{career.cv?.url ? (
						<a
							href={career.cv.url}
							target="_blank"
							rel="noopener noreferrer"
							className="group flex items-center gap-1.5 px-3 py-1 bg-[#DBD6AC]/5 hover:bg-[#DBD6AC]/15 border border-[#DBD6AC]/20 hover:border-[#DBD6AC]/50 rounded text-[10px] uppercase font-bold tracking-wider text-[#DBD6AC] hover:text-white transition-all duration-200 cursor-pointer"
						>
							<FileText
								size={12}
								className="opacity-70 group-hover:opacity-100 transition-opacity"
							/>

							<span className="truncate max-w-[150px] transition-colors">
								{career.cv.altText || "View CV"}
							</span>

							<Download
								size={12}
								className="opacity-70 group-hover:translate-y-[1px] group-hover:opacity-100 transition-all duration-200"
							/>
						</a>
					) : (
						<div className="flex items-center gap-1.5 px-3 py-1 opacity-40 select-none">
							<span className="text-[10px] uppercase font-bold tracking-wider">
								No CV
							</span>
						</div>
					)}
				</div>

				{/* Footer */}
				<div className="flex justify-center p-3 border-t border-[#DBD6AC]/10">
					<button
						onClick={() => onDelete(career._id)}
						className="text-red-400 text-[9px] uppercase tracking-widest hover:text-red-300 cursor-pointer"
					>
						Delete
					</button>
				</div>
			</div>
		))}
	</div>
);
