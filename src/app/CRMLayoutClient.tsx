"use client";

import { useEffect, useState } from "react";
import { RootLoader } from "@/components/RootLoader";

interface CRMLayoutClientProps {
	children: React.ReactNode;
}

export default function CRMLayoutClient({ children }: CRMLayoutClientProps) {
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const timer = setTimeout(() => setIsLoading(false), 100);
		return () => clearTimeout(timer);
	}, []);

	return isLoading ? <RootLoader /> : <>{children}</>;
}
