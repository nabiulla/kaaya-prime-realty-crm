"use client";

import { useState, useCallback, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";

interface GalleryProps {
	images: string[];
	title?: string;
	caption?: string;
	className?: string;
}

const Gallery = ({ images, title, caption, className }: GalleryProps) => {
	const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
	const [lightboxRef, lightboxApi] = useEmblaCarousel({ loop: true });
	const [lightboxOpen, setLightboxOpen] = useState(false);

	const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
	const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

	const lightboxPrev = useCallback(
		(e: React.MouseEvent) => {
			e.stopPropagation();
			lightboxApi?.scrollPrev();
		},
		[lightboxApi],
	);

	const lightboxNext = useCallback(
		(e: React.MouseEvent) => {
			e.stopPropagation();
			lightboxApi?.scrollNext();
		},
		[lightboxApi],
	);

	// Prevent background scroll when lightbox is open
	useEffect(() => {
		document.body.style.overflow = lightboxOpen ? "hidden" : "unset";
	}, [lightboxOpen]);

	if (!images || images.length === 0) return null;

	return (
		<div className={`relative ${className}`}>
			{/* Carousel */}
			<div
				className="overflow-hidden w-full h-80 md:h-[70vh]"
				ref={emblaRef}
			>
				<div className="flex h-full">
					{images.map((src, index) => (
						<div
							key={index}
							className="relative flex-[0_0_100%] h-full"
						>
							<Image
								src={src}
								alt={`Slide ${index + 1}`}
								fill
								className="object-cover opacity-80"
								priority={index === 0}
							/>
						</div>
					))}
				</div>
			</div>

			{/* Lightbox Trigger */}
			{images.length > 0 && (
				<button
					onClick={() => setLightboxOpen(true)}
					className="absolute bottom-4 right-4 z-30 p-3 bg-[#DBD6AC] text-[#2F4F4D] shadow-xl cursor-pointer hover:scale-105 transition-transform"
				>
					<Maximize2 size={18} />
				</button>
			)}

			{/* Carousel Arrows (Desktop) */}
			{images.length > 1 && (
				<div className="hidden md:block">
					<button
						onClick={scrollPrev}
						className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-[#2F4F4D]/60 text-[#DBD6AC] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
					>
						<ChevronLeft size={20} />
					</button>
					<button
						onClick={scrollNext}
						className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-[#2F4F4D]/60 text-[#DBD6AC] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
					>
						<ChevronRight size={20} />
					</button>
				</div>
			)}

			{/* Title & Caption */}
			{(title || caption) && (
				<div className="absolute bottom-6 left-6 z-20">
					{caption && (
						<span className="bg-[#DBD6AC] text-[#2F4F4D] px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-2 inline-block">
							{caption}
						</span>
					)}
					{title && (
						<h2 className="text-3xl font-bold uppercase tracking-tighter text-white leading-none drop-shadow-lg">
							{title}
						</h2>
					)}
				</div>
			)}

			{/* Lightbox Overlay */}
			{lightboxOpen && (
				<div className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden">
					<button
						onClick={() => setLightboxOpen(false)}
						className="absolute top-8 right-8 text-white z-[110] p-4 bg-white/10 rounded-full backdrop-blur-lg cursor-pointer"
					>
						<X size={32} />
					</button>

					<div
						className="w-full h-full flex items-center justify-center"
						ref={lightboxRef}
					>
						<div className="flex h-full w-full">
							{images.map((src, index) => (
								<div
									key={index}
									className="relative flex-[0_0_100%] w-full h-full flex items-center justify-center p-4"
								>
									<div className="relative w-full h-full">
										<Image
											src={src}
											alt={`Slide ${index + 1}`}
											fill
											className="object-contain"
											sizes="100vw"
										/>
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Lightbox Navigation */}
					{images.length > 1 && (
						<div className="absolute bottom-10 left-0 right-0 flex justify-center gap-10 z-[110]">
							<button
								onClick={lightboxPrev}
								className="p-4 bg-black/40 rounded-full text-white cursor-pointer active:scale-90 hover:bg-black/60 transition"
							>
								<ChevronLeft size={30} />
							</button>
							<button
								onClick={lightboxNext}
								className="p-4 bg-black/40 rounded-full text-white cursor-pointer active:scale-90 hover:bg-black/60 transition"
							>
								<ChevronRight size={30} />
							</button>
						</div>
					)}
				</div>
			)}
		</div>
	);
};

export default Gallery;
