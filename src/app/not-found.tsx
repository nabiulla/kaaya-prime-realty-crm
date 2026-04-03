"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
	return (
		<div className="bg-[#2F4F4D] text-[#DBD6AC] p-6 text-center">
			{/* Background Texture/Gradient */}
			<div className="fixed inset-0 opacity-20 pointer-events-none">
				<div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#DBD6AC] blur-[120px] rounded-full" />
				<div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-[#1a3331] blur-[100px] rounded-full" />
			</div>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, ease: "easeOut" }}
				className="relative z-10"
			>
				<h1 className="font-cormorant text-8xl md:text-9xl font-light italic leading-none mb-4">
					404
				</h1>

				<h2 className="font-cormorant text-2xl md:text-3xl tracking-wide mb-8">
					Not Found
				</h2>

				<p className="max-w-md mx-auto text-[#DBD6AC]/60 font-light leading-relaxed mb-12 text-sm md:text-base tracking-wide">
					The page you are looking for has been moved, deleted, or
					perhaps never existed in our current portfolio. Let us guide
					you back to your intelligence dashboard.
				</p>

				<div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
					<Link
						href="/crm"
						className="flex items-center gap-2 px-8 py-4 bg-[#DBD6AC] text-[#2F4F4D] rounded-full font-medium hover:scale-105 transition-transform active:scale-95 shadow-xl shadow-black/20"
					>
						<Home size={18} />
						Return to Dashboard
					</Link>

					<button
						onClick={() => window.history.back()}
						className="flex items-center gap-2 px-8 py-4 border border-[#DBD6AC]/20 rounded-full hover:bg-[#DBD6AC]/5 transition-colors cursor-pointer"
					>
						<ArrowLeft size={18} />
						Go Back
					</button>
				</div>
			</motion.div>
		</div>
	);
}
