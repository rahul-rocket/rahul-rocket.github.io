/**
 * Did the mailer actually send the message?
 *
 * `response.ok` is not the answer. Google Apps Script replies 200 to
 * everything, refusals included, so a check on the status code alone would tell
 * a visitor their message was sent while it was being discarded.
 */
export function relayAccepted(ok: boolean, payload: unknown): boolean {
	if (!ok || typeof payload !== 'object' || payload === null) return false
	return (payload as { success?: unknown }).success === true
}
