"use client";

import { useAuthStore } from "@/store/authStore";
import { RootLoader } from "@/components/RootLoader";
import { SessionGuard } from "@/components/SessionGuard";

export default function AuthProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const hasHydrated = useAuthStore((s) => s.hasHydrated);

	if (!hasHydrated) return <RootLoader />;

	return (
		<>
			<SessionGuard />
			{children}
		</>
	);
}
