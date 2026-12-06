# Backend integration guide

The website is a static front end. It has **no backend yet**, and the inquiry form says so honestly:
with no endpoint configured it validates, then tells the visitor that nothing was sent. This page
describes what to build so the form, a future admin dashboard and MongoDB can plug in without
changing any UI code.

## 1. Inquiry endpoint contract

Set `VITE_INQUIRY_ENDPOINT` to a URL that accepts:

```
POST  application/json
```

```jsonc
{
  "fullName": "string, 2–100 chars",
  "email": "string, valid email, lowercased",
  "company": "string, optional, ≤120 chars",
  "country": "string, from the country list",
  "service": "web-development | ui-ux-design | custom-software-development | ai-automation | saas-development | not-sure",
  "budget": "string, from the budget list",
  "timeline": "string, from the timeline list",
  "description": "string, 30–3000 chars",
  "elapsedMs": 41234,          // ms between form render and submit
  "captchaToken": "string?",   // present once bot protection is enabled
  "source": "webnext-website"
}
```

Responses the front end understands:

| Status | Meaning shown to visitor |
| --- | --- |
| `2xx` | "Inquiry received." Only a 2xx counts as success. |
| `429` | "Too many attempts. Wait a few minutes." |
| other `4xx` | "The server could not accept this inquiry." |
| `5xx`, network error, 15 s timeout | "Could not reach the server" / "server had a problem" |

**Never return 2xx until the inquiry is durably stored or queued.** The UI trusts that status.

## 2. What the server must do (the client cannot)

Client checks improve usability; they do not protect you. The server must:

1. **Re-validate everything** with the same rules (see `src/lib/inquiry.ts`). Treat the body as hostile.
2. **Enforce allow-lists** for `service`, `country`, `budget`, `timeline`.
3. **Escape on output.** Store raw text; escape when rendering HTML or building emails. Never concatenate into HTML or queries.
4. **Rate-limit** per IP (for example 5 per 15 minutes) and cap body size (for example 16 KB).
5. **Verify the captcha token** with the provider's server API (Turnstile `siteverify`) once enabled. Reject missing or failed tokens.
6. **Reject implausible `elapsedMs`** (for example under 3000 ms).
7. **CORS:** allow only your site origin. The client sends `credentials: 'omit'`.
8. **Notify the team** (email provider or queue) and store the record (section 4).
9. **Log without PII** where possible; do not log full descriptions.

## 3. Spam protection plan

| Layer | Status |
| --- | --- |
| Honeypot field (`website`) | **Implemented.** Filled → submission refused client-side. Also check server-side: if `website` is ever present, drop it. |
| Time-to-submit (`elapsedMs`) | **Implemented** (sent). Server enforces. |
| Input limits and sanitising | **Implemented.** |
| Turnstile / hCaptcha | **Planned.** Hook is `src/lib/captcha.ts`; key is `VITE_TURNSTILE_SITE_KEY`. Add the widget in `InquiryForm`, return its token from `getCaptchaToken()`. |
| Server rate limit | **Backend work.** |

## 4. Suggested MongoDB model

```ts
// inquiries
{
  _id: ObjectId,
  fullName: string,
  email: string,
  company?: string,
  country: string,
  service: string,
  budget: string,
  timeline: string,
  description: string,
  status: 'new' | 'contacted' | 'qualified' | 'won' | 'lost' | 'spam',
  notes: Array<{ at: Date; by: ObjectId; text: string }>,
  meta: { ipHash: string; userAgent?: string; elapsedMs: number },
  createdAt: Date,
  updatedAt: Date
}
// indexes: { createdAt: -1 }, { status: 1, createdAt: -1 }, { email: 1 }
```

Store a **hash** of the IP rather than the raw address. Add a retention rule and a delete-on-request
process to match the privacy policy.

## 5. Where the other data will come from

`src/data/*.ts` is the content layer. Each file exports typed arrays and lookup helpers
(`getProject`, `getService`). To move to a database:

1. Create collections `projects`, `services`, `founders`, `testimonials` matching the interfaces in those files.
2. Add `src/api/` with fetch functions returning the **same types**.
3. Replace the imports in pages and sections with data-loading hooks (or router loaders).

Types are already the contract, so components do not change.

## 6. Admin dashboard (future)

Keep it a **separate app and deployment** (for example `admin.yourdomain.com`), sharing the API.

- Authentication with short-lived sessions in `HttpOnly`, `Secure`, `SameSite=Lax` cookies. No tokens in `localStorage`.
- Role checks on every API route, not just in the UI.
- Argon2id or bcrypt for passwords; add TOTP 2FA for founders.
- Audit log for create, update and delete.
- Screens: inquiry inbox with status workflow, project editor with screenshot upload, testimonial approval (store `approvedOn`), founder profile editor.

## 7. Minimal reference handler (Node, illustrative)

This shows the shape only. Add your own rate limiter, email provider and database.

```ts
import type { IncomingMessage, ServerResponse } from 'node:http'

const SERVICES = ['web-development', 'ui-ux-design', 'custom-software-development', 'ai-automation', 'saas-development', 'not-sure']

export async function handleInquiry(req: IncomingMessage, res: ServerResponse, body: unknown) {
  const send = (code: number, json: object) => {
    res.writeHead(code, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(json))
  }
  if (typeof body !== 'object' || body === null) return send(400, { error: 'invalid' })
  const b = body as Record<string, unknown>
  const str = (v: unknown, min: number, max: number) =>
    typeof v === 'string' && v.trim().length >= min && v.trim().length <= max ? v.trim() : null

  const fullName = str(b.fullName, 2, 100)
  const email = str(b.email, 5, 254)
  const description = str(b.description, 30, 3000)
  const service = typeof b.service === 'string' && SERVICES.includes(b.service) ? b.service : null
  if (!fullName || !email || !description || !service) return send(422, { error: 'invalid' })
  if (typeof b.elapsedMs === 'number' && b.elapsedMs < 3000) return send(422, { error: 'too-fast' })

  // 1. verify captcha token  2. rate limit  3. insert into MongoDB  4. notify team
  // Only after the record is stored:
  return send(201, { ok: true })
}
```
