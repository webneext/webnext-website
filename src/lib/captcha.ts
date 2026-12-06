/**
 * Bot-protection hook point.
 *
 * Current layers (no third-party code loaded):
 *  1. A honeypot field real visitors never see.
 *  2. `elapsedMs` sent with every inquiry so the backend can reject instant posts.
 *  3. Client-side length limits and sanitising.
 *
 * Planned layer: Cloudflare Turnstile or hCaptcha. When VITE_TURNSTILE_SITE_KEY is set,
 * load the vendor script here, render the widget in <InquiryForm />, and return its token
 * from `getCaptchaToken`. The token MUST be verified on the server; client checks alone
 * can be bypassed. See docs/BACKEND.md.
 */
export const captchaSiteKey = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim() ?? ''

export async function getCaptchaToken(): Promise<string | undefined> {
  return undefined
}
