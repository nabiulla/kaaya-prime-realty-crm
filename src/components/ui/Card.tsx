import React from "react";
import { cn } from "./Button";

export function Card({
	className,
	children,
	...props
}: React.HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cn(
				"bg-navy-800/40 backdrop-blur-sm border border-white/5 rounded-xl overflow-hidden transition-all duration-300 hover:border-gold-500/30 hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)]",
				className,
			)}
			{...props}
		>
			{children}
		</div>
	);
}

export function CardHeader({
	className,
	children,
	...props
}: React.HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cn("px-6 py-5 border-b border-white/5", className)}
			{...props}
		>
			{children}
		</div>
	);
}

export function CardContent({
	className,
	children,
	...props
}: React.HTMLAttributes<HTMLDivElement>) {
	return (
		<div className={cn("p-6", className)} {...props}>
			{children}
		</div>
	);
}
