import { Mail, Phone, User } from "lucide-react";
import { Lead } from "../data/MOCK_LEADS";
import { format, parseISO } from "date-fns";

export const MobileLeads = ({
	leads,
	onDelete,
}: {
	leads: Lead[];
	onDelete: (id: string) => void;
}) => (
	<div className="flex flex-col gap-4 bg-[#2F4F4D]">
		{leads.map((lead) => (
			<div
				key={lead._id}
				className="border border-[#DBD6AC]/20 flex flex-col bg-[#DBD6AC]/5"
			>
				<div className="h-12 border-b border-[#DBD6AC]/20 flex items-center justify-between px-4 bg-[#DBD6AC] text-[#2F4F4D]">
					<div className="flex items-center gap-2">
						<User size={14} />
						<span className="font-bold uppercase tracking-widest text-xs">
							{lead.name}
						</span>
					</div>
					<span className="text-[9px] opacity-70 font-sans font-bold">
						{lead.createdAt
							? format(parseISO(lead.createdAt), "MM/dd/yy")
							: "--/--/--"}
					</span>
				</div>

				<div className="flex border-b border-[#DBD6AC]/10">
					<div className="flex-1 border-r border-[#DBD6AC]/10 h-14 flex flex-col justify-center items-center text-[10px] space-y-0.5">
						<div className="flex items-center gap-1">
							<Mail size={10} /> {lead.email}
						</div>
						<div className="flex items-center gap-1">
							<Phone size={10} /> {lead.phone}
						</div>
					</div>
					<div className="flex-1 h-14 flex flex-col justify-center items-center text-[10px]">
						<span className="text-[#DBD6AC] opacity-50 uppercase text-[8px] mb-0.5 tracking-tighter">
							Source
						</span>
						<span className="font-bold uppercase">
							{lead.source}
						</span>
					</div>
				</div>

				<div className="min-h-16 flex items-start justify-center p-4 italic text-[11px] text-center opacity-80 leading-snug">
					&quot;{lead.message}&quot;
				</div>

				<div className="flex justify-center p-3 border-t border-[#DBD6AC]/10">
					<button
						onClick={() => onDelete(lead._id)}
						className="text-red-400 text-[9px] uppercase tracking-widest hover:text-red-300"
					>
						Delete
					</button>
				</div>
			</div>
		))}
	</div>
);
