export const SESSION_EXPIRED_EVENT = "crm:session-expired";

export function emitSessionExpired() {
	if (typeof window !== "undefined") {
		window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
	}
}
