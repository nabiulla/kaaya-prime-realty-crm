import {
	Mail,
	Phone,
	Calendar,
	Globe,
	User,
	MessageSquare,
} from "lucide-react";
import { Lead } from "../data/MOCK_LEADS";
import { format, parseISO } from "date-fns";

export const DesktopLeads = ({
	leads,
	onDelete,
}: {
	leads: Lead[];
	onDelete: (id: string) => void;
}) => (
	<div className="flex flex-col">
		<div className="grid grid-cols-6 border-b border-[#DBD6AC]/20 bg-[#DBD6AC] text-[#2F4F4D] h-10 items-center text-[10px] uppercase font-bold tracking-[0.2em]">
			<div className="border-r border-[#2F4F4D]/10 h-full flex items-center justify-center">
				Identity
			</div>
			<div className="border-r border-[#2F4F4D]/10 h-full flex items-center justify-center">
				Contact Details
			</div>
			<div className="border-r border-[#2F4F4D]/10 h-full flex items-center justify-center">
				Source
			</div>
			<div className="border-r border-[#2F4F4D]/10 h-full flex items-center justify-center">
				Inquiry
			</div>
			<div className="h-full flex items-center justify-center">
				Timestamp
			</div>
			<div className="h-full flex items-center justify-center">
				Action
			</div>
		</div>

		{leads.map((lead) => (
			<div
				key={lead._id}
				className="grid grid-cols-6 border-b border-[#DBD6AC]/10 h-24 items-stretch group hover:bg-[#DBD6AC]/5 transition-colors"
			>
				<div className="border-r border-[#DBD6AC]/10 flex items-center justify-center flex-col text-center">
					<User size={16} className="mb-1 opacity-50" />
					<span className="text-sm font-bold uppercase tracking-widest">
						{lead.name}
					</span>
				</div>
				<div className="border-r border-[#DBD6AC]/10 flex flex-col justify-center items-center text-[11px] space-y-1 px-2 text-center">
					<div className="flex items-center gap-2 truncate w-full justify-center">
						<Mail size={12} /> {lead.email}
					</div>
					<div className="flex items-center gap-2">
						<Phone size={12} /> {lead.phone}
					</div>
				</div>
				<div className="border-r border-[#DBD6AC]/10 flex flex-col justify-center items-center text-[11px]">
					<span className="bg-[#DBD6AC] text-[#2F4F4D] px-2 py-0.5 mb-1 font-bold">
						{lead.source}
					</span>
					<div className="flex items-center gap-1 opacity-50">
						<Globe size={10} /> {lead.page}
					</div>
				</div>
				<div className="border-r border-[#DBD6AC]/10 flex flex-col items-center justify-center px-4">
					<MessageSquare size={14} className="mb-2 opacity-30" />
					<p className="text-xs italic text-center leading-tight opacity-80 line-clamp-2">
						&quot;{lead.message}&quot;
					</p>
				</div>
				<div className="border-r border-[#DBD6AC]/10 flex flex-col justify-center items-center opacity-60">
					<Calendar size={14} />
					<span className="text-[10px] tracking-widest uppercase">
						{lead.createdAt
							? format(parseISO(lead.createdAt), "MMM dd, yyyy")
							: "N/A"}
					</span>
				</div>
				<div className="border-r border-[#DBD6AC]/10  flex flex-col justify-center items-center">
					<button
						onClick={() => onDelete(lead._id)}
						className="border border-red-500/40 px-3 py-1 text-red-400 text-[9px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all cursor-pointer"
					>
						Delete
					</button>
				</div>
			</div>
		))}
	</div>
);
