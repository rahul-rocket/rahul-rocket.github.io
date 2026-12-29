/**
 * Where the contact form posts: a Google Apps Script web app that emails the
 * message to the owner. Source and setup: scripts/contact-mailer/.
 *
 * Empty (the default everywhere but the deploy workflow) means there is nowhere
 * to post, and the form becomes a composer that opens the visitor's mail client
 * with the message filled in.
 *
 * `NEXT_PUBLIC_` is required, since this is read in the browser. The URL is
 * public either way.
 */
export const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || ""

export type RelayField = "name" | "email" | "message"

export type RelayResult =
  | { status: "sent" }
  | { status: "rate-limited" }
  | { status: "failed"; errors: Partial<Record<RelayField, string>> }

/**
 * Post a submission and report what actually happened to it.
 *
 * The body is form-encoded, NOT JSON: a JSON content type triggers a CORS
 * preflight, and Apps Script cannot answer one.
 */
export async function sendToRelay(
  fields: Record<RelayField | "_honey", string>
): Promise<RelayResult> {
  try {
    const response = await fetch(`${CONTACT_ENDPOINT}?format=json`, {
      method: "POST",
      body: new URLSearchParams(fields),
    })
    const payload: unknown = await response.json()
    return readRelayReply(response.ok, payload)
  } catch {
    // Offline, blocked, or an HTML error page from Google instead of JSON.
    return { status: "failed", errors: {} }
  }
}

/**
 * Apps Script answers 200 to everything, refusals included, so the status code
 * says nothing about delivery. Only an explicit `success: true` counts as sent.
 */
function readRelayReply(ok: boolean, payload: unknown): RelayResult {
  if (!ok || typeof payload !== "object" || payload === null) {
    return { status: "failed", errors: {} }
  }
  const { success, reason, errors } = payload as Record<string, unknown>
  if (success === true) return { status: "sent" }
  if (reason === "rate-limited") return { status: "rate-limited" }

  const collected: Partial<Record<RelayField, string>> = {}
  if (typeof errors === "object" && errors !== null) {
    for (const field of ["name", "email", "message"] as const) {
      const message = (errors as Record<string, unknown>)[field]
      if (typeof message === "string") collected[field] = message
    }
  }
  return { status: "failed", errors: collected }
}
