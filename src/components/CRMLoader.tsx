"use client";

import { Loader2 } from "lucide-react";

export function CRMLoader() {
	return (
		<div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#2F4F4D]">
			{/* Background ambient glow */}
			<div className="absolute w-[300px] h-[300px] bg-[#DBD6AC]/5 rounded-full blur-[100px] animate-pulse" />

			<div className="relative flex flex-col items-center gap-6">
				{/* Logo/Icon Container */}
				<div className="relative">
					<Loader2
						className="animate-spin text-[#DBD6AC] opacity-20"
						size={64}
						strokeWidth={1}
					/>
					<div className="absolute inset-0 flex items-center justify-center">
						<span className="font-cormorant text-2xl font-light text-[#DBD6AC] tracking-widest animate-pulse">
							K
						</span>
					</div>
				</div>

				{/* Text Branding */}
				<div className="flex flex-col items-center gap-1">
					<h2 className="font-cormorant text-xl tracking-[0.3em] uppercase text-[#DBD6AC]">
						Kaaya Prime
					</h2>
					<div className="h-[1px] w-12 bg-[#DBD6AC]/30 mt-1" />
					<p className="font-inter text-[10px] uppercase tracking-[0.2em] text-[#DBD6AC]/50 mt-2">
						Checking User Authentication
					</p>
				</div>
			</div>

			{/* Subtle Progress Bar (Bottom) */}
			<div className="absolute bottom-0 left-0 h-[2px] w-full bg-[#DBD6AC]/5 overflow-hidden">
				<div className="h-full bg-[#DBD6AC]/40 w-1/3 animate-loading-slide" />
			</div>
		</div>
	);
}
