"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { SESSION_EXPIRED_EVENT } from "@/lib/sessionEvents";

export function SessionGuard() {
	useEffect(() => {
		const handler = () => {
			toast.error("Session Expired", {
				description: "You have been logged out. Please sign in again.",
				duration: 5000,
			});
		};

		window.addEventListener(SESSION_EXPIRED_EVENT, handler);
		return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handler);
	}, []);

	return null;
}
