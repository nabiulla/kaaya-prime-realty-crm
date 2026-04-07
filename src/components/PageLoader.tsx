"use client";

const PageLoader = () => {
	return (
		<div className="w-full flex flex-col items-center bg-[#2F4F4D] text-[#DBD6AC] font-cormorant pt-8">
			<div className="flex flex-col items-center max-w-xs w-full px-8">
				<h2 className="text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase mb-4 opacity-80 animate-pulse">
					Loading
				</h2>

				<div className="relative w-full h-px bg-[#DBD6AC]/10 overflow-hidden">
					<div
						className="absolute h-full bg-[#DBD6AC] w-1/3 animate-progress-slide"
						style={{
							boxShadow: "0 0 10px rgba(219, 214, 172, 0.4)",
						}}
					/>
				</div>
			</div>

			<style jsx global>{`
				@keyframes progress-slide {
					0% {
						transform: translateX(-150%);
					}
					100% {
						transform: translateX(350%);
					}
				}
				.animate-progress-slide {
					animation: progress-slide 1.8s cubic-bezier(0.4, 0, 0.2, 1)
						infinite;
				}
			`}</style>
		</div>
	);
};

export default PageLoader;
