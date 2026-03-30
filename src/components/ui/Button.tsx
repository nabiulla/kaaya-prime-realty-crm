import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: "primary" | "secondary" | "outline" | "ghost";
	size?: "sm" | "md" | "lg";
	children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{ className, variant = "primary", size = "md", children, ...props },
		ref,
	) => {
		const baseStyles =
			"inline-flex items-center justify-center rounded-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#DBD6AC]/30 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

		const variants = {
			// Solid Champagne with Slate text - The "Hero" Action
			primary:
				"bg-[#DBD6AC] text-[#1A2E2D] hover:bg-[#E5E1C5] shadow-[0_4px_20px_rgba(219,214,172,0.15)] hover:shadow-[0_8px_30px_rgba(219,214,172,0.3)] hover:-translate-y-0.5",

			// Deep Slate - For balanced, secondary actions
			secondary:
				"bg-[#2F4F4D] text-white hover:bg-[#3a5f5d] border border-white/10 shadow-lg",

			// Transparent with Champagne borders - Sophisticated & Light
			outline:
				"border border-[#DBD6AC]/50 text-[#DBD6AC] hover:bg-[#DBD6AC]/10 hover:border-[#DBD6AC]",

			// Subtle hover for Nav items or utility links
			ghost: "text-gray-300 hover:text-[#DBD6AC] hover:bg-[#DBD6AC]/5",
		};

		const sizes = {
			sm: "h-9 px-4 text-xs tracking-wider uppercase",
			md: "h-11 px-6 text-sm tracking-wide uppercase",
			lg: "h-14 px-8 text-sm tracking-widest uppercase",
		};

		return (
			<button
				ref={ref}
				className={cn(
					baseStyles,
					variants[variant],
					sizes[size],
					className,
				)}
				{...props}
			>
				{children}
			</button>
		);
	},
);

Button.displayName = "Button";
