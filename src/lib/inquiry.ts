import { budgetOptions, countryOptions, timelineOptions } from '@/data/inquiryOptions'
import { services } from '@/data/services'

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface InquiryFormValues {
  fullName: string
  email: string
  company: string
  country: string
  service: string
  budget: string
  timeline: string
  description: string
  /** Honeypot. Real visitors never see or fill this field. */
  website: string
}

export type InquiryField = Exclude<keyof InquiryFormValues, 'website'>
export type InquiryErrors = Partial<Record<InquiryField, string>>

/** Payload sent to the backend. Matches the contract in docs/BACKEND.md. */
export interface InquiryPayload {
  fullName: string
  email: string
  company?: string
  country: string
  service: string
  budget: string
  timeline: string
  description: string
  /** Milliseconds between form render and submit. Backends can reject implausibly fast posts. */
  elapsedMs: number
  /** Token from the bot-protection widget, when configured. Verify server-side. */
  captchaToken?: string
  source: 'webnext-website'
}

export type SubmitResult =
  | { status: 'sent' }
  /** No endpoint is configured, so nothing was transmitted. */
  | { status: 'unavailable' }
  | { status: 'error'; message: string }

export const emptyValues: InquiryFormValues = {
  fullName: '',
  email: '',
  company: '',
  country: '',
  service: '',
  budget: '',
  timeline: '',
  description: '',
  website: '',
}

/* -------------------------------------------------------------------------- */
/* Sanitising and validation                                                  */
/* -------------------------------------------------------------------------- */

/** Removes control characters and collapses runaway whitespace. Output is always rendered as text, never HTML. */
export function cleanText(value: string, multiline = false): string {
  // eslint-disable-next-line no-control-regex
  const stripped = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
  const normalised = multiline ? stripped.replace(/\n{3,}/g, '\n\n') : stripped.replace(/\s+/g, ' ')
  return normalised.trim()
}

const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/

const serviceValues = services.map((s) => s.slug as string).concat('not-sure')
export const serviceChoices: Array<{ value: string; label: string }> = [
  ...services.map((s) => ({ value: s.slug as string, label: s.title })),
  { value: 'not-sure', label: 'Not sure yet' },
]

export const LIMITS = { name: 100, company: 120, description: 3000, minDescription: 30 } as const

export function validateInquiry(values: InquiryFormValues): InquiryErrors {
  const errors: InquiryErrors = {}
  const name = cleanText(values.fullName)
  const email = cleanText(values.email)
  const description = cleanText(values.description, true)

  if (!name) errors.fullName = 'Enter your full name.'
  else if (name.length < 2) errors.fullName = 'Your name needs at least 2 characters.'
  else if (name.length > LIMITS.name) errors.fullName = `Keep your name under ${LIMITS.name} characters.`

  if (!email) errors.email = 'Enter your business email address.'
  else if (!EMAIL_PATTERN.test(email) || email.length > 254) errors.email = 'Enter a valid email address, like name@company.com.'

  if (cleanText(values.company).length > LIMITS.company) errors.company = `Keep the company name under ${LIMITS.company} characters.`

  if (!values.country) errors.country = 'Select your country.'
  else if (!(countryOptions as readonly string[]).includes(values.country)) errors.country = 'Select a country from the list.'

  if (!values.service) errors.service = 'Select the service you need.'
  else if (!serviceValues.includes(values.service)) errors.service = 'Select a service from the list.'

  if (!values.budget) errors.budget = 'Select an estimated budget. “Not sure yet” is fine.'
  else if (!(budgetOptions as readonly string[]).includes(values.budget)) errors.budget = 'Select a budget from the list.'

  if (!values.timeline) errors.timeline = 'Select a timeline. “Flexible” is fine.'
  else if (!(timelineOptions as readonly string[]).includes(values.timeline)) errors.timeline = 'Select a timeline from the list.'

  if (!description) errors.description = 'Tell us briefly about the project.'
  else if (description.length < LIMITS.minDescription)
    errors.description = `Add a little more detail, at least ${LIMITS.minDescription} characters (${description.length} so far).`
  else if (description.length > LIMITS.description) errors.description = `Keep the description under ${LIMITS.description} characters.`

  return errors
}

export function toPayload(values: InquiryFormValues, elapsedMs: number, captchaToken?: string): InquiryPayload {
  const company = cleanText(values.company)
  return {
    fullName: cleanText(values.fullName),
    email: cleanText(values.email).toLowerCase(),
    ...(company ? { company } : {}),
    country: values.country,
    service: values.service,
    budget: values.budget,
    timeline: values.timeline,
    description: cleanText(values.description, true),
    elapsedMs,
    ...(captchaToken ? { captchaToken } : {}),
    source: 'webnext-website',
  }
}

/* -------------------------------------------------------------------------- */
/* Submission                                                                 */
/* -------------------------------------------------------------------------- */

const ENDPOINT = (import.meta.env.VITE_INQUIRY_ENDPOINT as string | undefined)?.trim() ?? ''

export const isInquiryBackendConfigured = ENDPOINT.length > 0

/**
 * Sends the inquiry to the configured backend.
 *
 * It never reports success unless the server answered with a 2xx status.
 * With no endpoint configured it returns `unavailable` so the UI can say so honestly.
 */
export async function submitInquiry(payload: InquiryPayload): Promise<SubmitResult> {
  if (!isInquiryBackendConfigured) return { status: 'unavailable' }

  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 15_000)
  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
      credentials: 'omit',
    })
    if (response.ok) return { status: 'sent' }
    if (response.status === 429) return { status: 'error', message: 'Too many attempts. Wait a few minutes and try again.' }
    if (response.status >= 400 && response.status < 500)
      return { status: 'error', message: 'The server could not accept this inquiry. Check your details and try again.' }
    return { status: 'error', message: 'Our server had a problem. Try again shortly.' }
  } catch (error) {
    const aborted = error instanceof DOMException && error.name === 'AbortError'
    return {
      status: 'error',
      message: aborted ? 'The request timed out. Check your connection and try again.' : 'Could not reach the server. Check your connection and try again.',
    }
  } finally {
    window.clearTimeout(timer)
  }
}

/** Plain-text copy of an inquiry, used by the "copy details" fallback. */
export function inquiryToText(p: InquiryPayload): string {
  const serviceLabel = serviceChoices.find((s) => s.value === p.service)?.label ?? p.service
  return [
    `Name: ${p.fullName}`,
    `Email: ${p.email}`,
    p.company ? `Company: ${p.company}` : null,
    `Country: ${p.country}`,
    `Service: ${serviceLabel}`,
    `Budget: ${p.budget}`,
    `Timeline: ${p.timeline}`,
    '',
    p.description,
  ]
    .filter((line): line is string => line !== null)
    .join('\n')
}
