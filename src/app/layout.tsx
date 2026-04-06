import "./globals.css";
import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import { Toaster } from "sonner";
import TanstackProvider from "@/providers/TanstackProvider";
import AuthProvider from "@/providers/AuthProvider";

const inter = Inter({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700"],
	variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700"],
	style: ["normal", "italic"],
	variable: "--font-cormorant",
});

export const metadata: Metadata = {
	title: {
		default: "CRM | Kaaya Prime Realty",
		template: "%s | Kaaya Prime CRM",
	},
	description:
		"Internal management portal for Kaaya Prime Realty real estate intelligence and client portfolios.",
	robots: {
		index: false,
		follow: false,
	},
};

export default function CRMRootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
			<body
				className={`bg-[#2F4F4D] text-[#DBD6AC] antialiased selection:bg-[#DBD6AC] selection:text-[#2F4F4D]`}
			>
				<TanstackProvider>
					<AuthProvider>
						<main className="min-h-screen font-sans">
							{children}
						</main>
					</AuthProvider>
				</TanstackProvider>

				{/* Sonner Toaster with Custom Theme */}
				<Toaster
					position="top-right"
					toastOptions={{
						style: {
							background: "rgba(20, 35, 34, 0.85)",
							backdropFilter: "blur(12px)",
							WebkitBackdropFilter: "blur(12px)",
							color: "#DBD6AC",
							border: "1px solid rgba(219, 214, 172, 0.3)",
							borderRadius: "0px",
							padding: "16px",
						},
					}}
				/>
			</body>
		</html>
	);
}
