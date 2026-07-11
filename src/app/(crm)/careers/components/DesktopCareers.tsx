import {
	Mail,
	Phone,
	User,
	MapPin,
	FileText,
	Calendar,
	Download,
} from "lucide-react";
import { format, parseISO } from "date-fns";
import type { Career } from "@/api/career.api";

export const DesktopCareers = ({
	careers,
	onDelete,
}: {
	careers: Career[];
	onDelete: (id: string) => void;
}) => (
	<div className="flex flex-col">
		<div className="grid grid-cols-6 border-b border-[#DBD6AC]/20 bg-[#DBD6AC] text-[#2F4F4D] h-10 items-center text-[10px] uppercase font-bold tracking-[0.2em]">
			<div className="border-r border-[#2F4F4D]/10 h-full flex items-center justify-center">
				Applicant
			</div>
			<div className="border-r border-[#2F4F4D]/10 h-full flex items-center justify-center">
				Contact Details
			</div>
			<div className="border-r border-[#2F4F4D]/10 h-full flex items-center justify-center">
				Location
			</div>
			<div className="border-r border-[#2F4F4D]/10 h-full flex items-center justify-center">
				Resume / CV
			</div>
			<div className="border-r border-[#2F4F4D]/10 h-full flex items-center justify-center">
				Date Applied
			</div>
			<div className="h-full flex items-center justify-center">
				Action
			</div>
		</div>

		{careers.map((career) => (
			<div
				key={career._id}
				className="grid grid-cols-6 border-b border-[#DBD6AC]/10 h-24 items-stretch group hover:bg-[#DBD6AC]/5 transition-colors"
			>
				{/* Applicant */}
				<div className="border-r border-[#DBD6AC]/10 flex items-center justify-center flex-col text-center">
					<User size={16} className="mb-1 opacity-50" />
					<span className="text-sm font-bold uppercase tracking-widest">
						{career.fullName}
					</span>
				</div>

				{/* Contact */}
				<div className="border-r border-[#DBD6AC]/10 flex flex-col justify-center items-center text-[11px] space-y-1 px-2 text-center">
					<div className="flex items-center gap-2 truncate w-full justify-center">
						<Mail size={12} />
						<span className="truncate">{career.email}</span>
					</div>

					<div className="flex items-center gap-2">
						<Phone size={12} />
						{career.phone}
					</div>
				</div>

				{/* Location */}
				<div className="border-r border-[#DBD6AC]/10 flex flex-col justify-center items-center text-[11px]">
					<span className="bg-[#DBD6AC] text-[#2F4F4D] px-2 py-0.5 mb-1 font-bold">
						{career.location}
					</span>

					<div className="flex items-center gap-1 opacity-50 mt-1">
						<MapPin size={10} />
						Location
					</div>
				</div>

				{/* Resume / CV */}
				<div className="border-r border-[#DBD6AC]/10 flex flex-col items-center justify-center px-4">
					<FileText size={16} className="mb-2 text-[#DBD6AC]/60" />

					{career.cv?.url ? (
						<a
							href={career.cv.url}
							target="_blank"
							rel="noopener noreferrer"
							className="group inline-flex items-center gap-2 rounded-full border border-[#DBD6AC]/30 bg-[#DBD6AC]/10 px-3 py-1.5 text-xs font-medium text-[#DBD6AC] transition-all duration-200 hover:border-[#DBD6AC] hover:bg-[#DBD6AC] hover:text-[#1B2A2F]"
						>
							<Download
								size={14}
								className="transition-transform group-hover:translate-y-0.5"
							/>
							<span>View CV</span>
						</a>
					) : (
						<span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/40">
							No CV
						</span>
					)}
				</div>

				{/* Date */}
				<div className="border-r border-[#DBD6AC]/10 flex flex-col justify-center items-center opacity-60">
					<Calendar size={14} className="mb-1" />

					<span className="text-[10px] tracking-widest uppercase">
						{career.createdAt
							? format(parseISO(career.createdAt), "MMM dd, yyyy")
							: "N/A"}
					</span>
				</div>

				{/* Action */}
				<div className="flex items-center justify-center">
					<button
						onClick={() => onDelete(career._id)}
						className="border border-red-500/40 px-3 py-1 text-red-400 text-[9px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all cursor-pointer"
					>
						Delete
					</button>
				</div>
			</div>
		))}
	</div>
);
