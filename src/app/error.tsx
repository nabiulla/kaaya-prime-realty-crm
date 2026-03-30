"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	AlertTriangle,
	RefreshCcw,
	Home,
	ChevronDown,
	Terminal,
	Copy,
	Check,
} from "lucide-react";
import Link from "next/link";

export default function Error({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	const [isStackVisible, setIsStackVisible] = useState(false);
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		console.error("CRM Error Boundary:", error);
	}, [error]);

	const copyToClipboard = () => {
		navigator.clipboard.writeText(
			`${error.message}\n\nStack Trace:\n${error.stack}`,
		);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	return (
		<div className="min-h-[80vh] flex items-center justify-center p-6">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				className="relative overflow-hidden bg-[#2F4F4D] border border-[#DBD6AC]/10 rounded-3xl p-8 md:p-12 max-w-2xl w-full shadow-2xl"
			>
				{/* Visual Accent */}
				<div className="absolute top-0 right-0 w-32 h-32 bg-[#DBD6AC]/5 blur-3xl rounded-full" />

				<div className="relative z-10 text-center">
					<div className="inline-flex p-4 rounded-2xl bg-red-500/10 text-red-400 mb-6">
						<AlertTriangle size={32} />
					</div>

					<h1 className="font-cormorant text-2xl md:text-3xl lg:text-4xl font-light italic mb-4 text-[#DBD6AC]">
						System Interruption
					</h1>

					<p className="text-[#DBD6AC]/60 font-light mb-8 leading-relaxed max-w-md mx-auto">
						Something went wrong while processing this view. Our
						dashboard encountered an unexpected technical signature.
					</p>

					<div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
						<button
							onClick={() => reset()}
							className="flex items-center justify-center gap-2 px-8 py-4 bg-[#DBD6AC] text-[#2F4F4D] rounded-full font-medium hover:scale-105 transition-all active:scale-95 shadow-lg shadow-black/20"
						>
							<RefreshCcw size={18} />
							Try Again
						</button>

						<Link
							href="/dashboard"
							className="flex items-center justify-center gap-2 px-8 py-4 border border-[#DBD6AC]/20 rounded-full text-[#DBD6AC] hover:bg-[#DBD6AC]/5 transition-colors"
						>
							<Home size={18} />
							Return Home
						</Link>
					</div>

					<div className="border-t border-[#DBD6AC]/5 pt-6">
						<button
							onClick={() => setIsStackVisible(!isStackVisible)}
							className="flex items-center justify-center gap-2 mx-auto text-[11px] uppercase tracking-[0.2em] text-[#DBD6AC]/30 hover:text-[#DBD6AC]/60 transition-colors cursor-pointer"
						>
							<Terminal size={12} />
							{isStackVisible
								? "Hide Technical Details"
								: "Show Technical Details"}
							<ChevronDown
								size={12}
								className={`transition-transform duration-300 ${isStackVisible ? "rotate-180" : ""}`}
							/>
						</button>

						<AnimatePresence>
							{isStackVisible && (
								<motion.div
									initial={{ height: 0, opacity: 0 }}
									animate={{ height: "auto", opacity: 1 }}
									exit={{ height: 0, opacity: 0 }}
									className="overflow-hidden"
								>
									<div className="mt-6 text-left relative group">
										<div className="absolute right-3 top-3 z-20">
											<button
												onClick={copyToClipboard}
												className="p-2 rounded-lg bg-[#2F4F4D]/80 backdrop-blur-sm border border-[#DBD6AC]/10 text-[#DBD6AC]/40 hover:text-[#DBD6AC] transition-colors"
											>
												{copied ? (
													<Check size={14} />
												) : (
													<Copy size={14} />
												)}
											</button>
										</div>

										<div
											className="bg-black/20 backdrop-blur-md rounded-xl p-6 border border-[#DBD6AC]/5 font-mono text-[12px] leading-relaxed text-[#DBD6AC]/50 max-h-[300px] overflow-y-auto"
											style={{
												msOverflowStyle:
													"none" /* IE and Edge */,
												scrollbarWidth:
													"none" /* Firefox */,
											}}
										>
											{/* Webkit hide scrollbar */}
											<style jsx>{`
												div::-webkit-scrollbar {
													display: none;
												}
											`}</style>

											<p className="text-red-400/80 mb-2 font-bold uppercase tracking-wider text-[10px]">
												{error.name || "Error"}
											</p>
											<p className="text-[#DBD6AC]/80 mb-4 font-medium">
												{error.message}
											</p>
											<pre className="whitespace-pre-wrap opacity-60">
												{error.stack ||
													"No stack trace available."}
											</pre>
										</div>
									</div>
								</motion.div>
							)}
						</AnimatePresence>
					</div>

					{error.digest && (
						<p className="mt-8 text-[9px] uppercase tracking-[0.3em] text-[#DBD6AC]/10">
							Digest: {error.digest}
						</p>
					)}
				</div>
			</motion.div>
		</div>
	);
}
