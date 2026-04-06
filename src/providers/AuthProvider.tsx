"use client";

import { useAuthStore } from "@/store/authStore";
import { RootLoader } from "@/components/RootLoader";

export default function AuthProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const hasHydrated = useAuthStore((s) => s.hasHydrated);

	if (!hasHydrated) return <RootLoader />;

	return <>{children}</>;
}
