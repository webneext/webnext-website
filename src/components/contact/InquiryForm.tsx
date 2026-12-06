import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { CircleAlert, Check, Copy, LoaderCircle } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { budgetOptions, countryOptions, timelineOptions } from '@/data/inquiryOptions'
import { site } from '@/data/site'
import { getCaptchaToken } from '@/lib/captcha'
import { cn } from '@/lib/cn'
import {
  LIMITS,
  cleanText,
  emptyValues,
  inquiryToText,
  isInquiryBackendConfigured,
  serviceChoices,
  submitInquiry,
  toPayload,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryFormValues,
} from '@/lib/inquiry'

type Status = 'idle' | 'submitting' | 'sent' | 'unavailable' | 'error'

const controlClass =
  'block w-full rounded-md border bg-white px-4 py-3 text-[0.98rem] text-text placeholder:text-subtle transition-colors focus:border-violet focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-violet/20'

interface FieldProps {
  id: string
  label: string
  optional?: boolean
  hint?: string
  error?: string
  children: (props: { id: string; describedBy: string | undefined; invalid: boolean }) => ReactNode
  className?: string
}

function Field({ id, label, optional, hint, error, children, className }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-text">
        {label}
        {optional && <span className="ml-2 font-normal text-subtle">Optional</span>}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {hint && !error && (
        <p id={hintId} className="mt-2 text-sm text-subtle">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-2 flex items-start gap-2 text-sm text-[#A34F43]">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}

export function InquiryForm() {
  const uid = useId()
  const reduce = useReducedMotion()
  const [params] = useSearchParams()
  const [values, setValues] = useState<InquiryFormValues>(emptyValues)
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverMessage, setServerMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const startedAt = useRef<number>(Date.now())
  const statusRef = useRef<HTMLDivElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const id = (name: string) => `${uid}-${name}`

  // Pre-select a service from ?service=slug, ignoring anything that is not a known option.
  useEffect(() => {
    const requested = params.get('service')
    if (requested && serviceChoices.some((s) => s.value === requested)) {
      setValues((v) => (v.service ? v : { ...v, service: requested }))
    }
  }, [params])

  // Move focus to the result message so keyboard and screen-reader users hear it.
  useEffect(() => {
    if (status === 'sent' || status === 'unavailable' || status === 'error') statusRef.current?.focus()
  }, [status])

  const update =
    (field: keyof InquiryFormValues) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const next = { ...values, [field]: event.target.value }
      setValues(next)
      if (field !== 'website' && (touched[field as InquiryField] || submitAttempted)) {
        setErrors((prev) => {
          const all = validateInquiry(next)
          const copy = { ...prev }
          const key = field as InquiryField
          if (all[key]) copy[key] = all[key]
          else delete copy[key]
          return copy
        })
      }
    }

  const blur = (field: InquiryField) => () => {
    setTouched((t) => ({ ...t, [field]: true }))
    const all = validateInquiry(values)
    setErrors((prev) => {
      const copy = { ...prev }
      if (all[field]) copy[field] = all[field]
      else delete copy[field]
      return copy
    })
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'submitting') return
    setSubmitAttempted(true)

    const found = validateInquiry(values)
    setErrors(found)
    const order: InquiryField[] = ['fullName', 'email', 'company', 'country', 'service', 'budget', 'timeline', 'description']
    const firstInvalid = order.find((f) => found[f])
    if (firstInvalid) {
      // Let the summary render, then move focus to it so the problem is announced.
      window.setTimeout(() => summaryRef.current?.focus(), 0)
      return
    }

    // Honeypot: only automated tools fill this. Quietly refuse and do not claim success.
    if (values.website.trim() !== '') {
      setServerMessage('We could not process this submission.')
      setStatus('error')
      return
    }

    setStatus('submitting')
    const payload = toPayload(values, Date.now() - startedAt.current, await getCaptchaToken())
    const result = await submitInquiry(payload)
    if (result.status === 'sent') {
      setStatus('sent')
      setValues(emptyValues)
      setTouched({})
      setSubmitAttempted(false)
    } else if (result.status === 'unavailable') {
      setStatus('unavailable')
    } else {
      setServerMessage(result.message)
      setStatus('error')
    }
  }

  const copyDetails = async () => {
    const text = inquiryToText(toPayload(values, 0))
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const errorEntries = (Object.entries(errors) as Array<[InquiryField, string]>).filter(([, m]) => Boolean(m))
  const fieldLabels: Record<InquiryField, string> = {
    fullName: 'Full name',
    email: 'Business email',
    company: 'Company name',
    country: 'Country',
    service: 'Service',
    budget: 'Estimated budget',
    timeline: 'Project timeline',
    description: 'Project description',
  }
  const border = (invalid: boolean) => (invalid ? 'border-[#C76B5D]' : 'border-line-strong')
  const descriptionLength = cleanText(values.description, true).length

  /* ------------------------------ Result views ----------------------------- */

  if (status === 'sent') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-md border border-line-strong bg-ink-900 p-8 outline-none sm:p-10">
        <span className="flex size-10 items-center justify-center rounded-full bg-sky/15 text-violet">
          <Check aria-hidden className="size-5" />
        </span>
        <h2 className="display-3 mt-6">Inquiry received.</h2>
        <p className="prose-body mt-4">
          Thank you. We read every inquiry and will reply to the email address you gave us. Please check your spam folder if
          you have not heard from us.
        </p>
        <Button variant="secondary" className="mt-8" onClick={() => { setStatus('idle'); startedAt.current = Date.now() }}>
          Send another inquiry
        </Button>
      </div>
    )
  }

  if (status === 'unavailable') {
    return (
      <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-md border border-line-strong bg-ink-900 p-8 outline-none sm:p-10">
        <span className="flex size-10 items-center justify-center rounded-full bg-[#C76B5D]/10 text-[#A34F43]">
          <CircleAlert aria-hidden className="size-5" />
        </span>
        <h2 className="display-3 mt-6">Your inquiry has not been sent.</h2>
        <p className="prose-body mt-4">
          Our inquiry service is not connected yet, so nothing left your device. Your details are still in the form.
          {site.email
            ? ' You can email us directly instead.'
            : ' Copy them below and send them to us as soon as our contact details are published.'}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {site.email && (
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent('Project inquiry')}&body=${encodeURIComponent(inquiryToText(toPayload(values, 0)))}`}
              className="inline-flex h-12 items-center justify-center rounded-full bg-violet px-7 text-[0.95rem] font-medium text-white transition-colors hover:bg-rose-dark"
            >
              Email us these details
            </a>
          )}
          <Button variant={site.email ? 'secondary' : 'primary'} size="lg" onClick={copyDetails}>
            <Copy aria-hidden className="size-4" />
            {copied ? 'Copied to clipboard' : 'Copy my details'}
          </Button>
          <Button variant="quiet" size="lg" onClick={() => setStatus('idle')}>
            Edit my details
          </Button>
        </div>
        <span className="sr-only" aria-live="polite">
          {copied ? 'Details copied to clipboard' : ''}
        </span>
      </div>
    )
  }

  /* ---------------------------------- Form --------------------------------- */

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby={`${uid}-intro`} className="space-y-6">
      <p id={`${uid}-intro`} className="text-sm text-subtle">
        Fields are required unless marked optional.
        {!isInquiryBackendConfigured && ' Note: the inquiry service is not connected in this build, so submissions are validated but not transmitted.'}
      </p>

      <AnimatePresence>
        {errorEntries.length > 0 && submitAttempted && (
          <m.div
            ref={summaryRef}
            tabIndex={-1}
            role="alert"
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden rounded-md border border-[#C76B5D]/50 bg-[#C76B5D]/[0.06] outline-none"
          >
            <div className="p-5">
              <p className="font-medium text-text">
                {errorEntries.length === 1 ? 'There is 1 thing to fix' : `There are ${errorEntries.length} things to fix`}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {errorEntries.map(([field, message]) => (
                  <li key={field}>
                    <a href={`#${id(field)}`} className="text-[#A34F43] underline underline-offset-4" onClick={(e) => { e.preventDefault(); document.getElementById(id(field))?.focus() }}>
                      {fieldLabels[field]}: {message}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {status === 'error' && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="flex items-start gap-3 rounded-md border border-[#C76B5D]/50 bg-[#C76B5D]/[0.06] p-5 outline-none">
          <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-[#A34F43]" />
          <div>
            <p className="font-medium text-text">We could not send your inquiry.</p>
            <p className="mt-1 text-sm text-muted">{serverMessage} Your details are still here, so you can try again.</p>
          </div>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id('fullName')} label="Full name" error={errors.fullName}>
          {(p) => (
            <input
              id={p.id}
              name="fullName"
              type="text"
              autoComplete="name"
              maxLength={LIMITS.name + 20}
              value={values.fullName}
              onChange={update('fullName')}
              onBlur={blur('fullName')}
              aria-invalid={p.invalid}
              aria-describedby={p.describedBy}
              aria-required="true"
              className={cn(controlClass, border(p.invalid))}
            />
          )}
        </Field>
        <Field id={id('email')} label="Business email" error={errors.email}>
          {(p) => (
            <input
              id={p.id}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              value={values.email}
              onChange={update('email')}
              onBlur={blur('email')}
              aria-invalid={p.invalid}
              aria-describedby={p.describedBy}
              aria-required="true"
              placeholder="name@company.com"
              className={cn(controlClass, border(p.invalid))}
            />
          )}
        </Field>
        <Field id={id('company')} label="Company name" optional error={errors.company}>
          {(p) => (
            <input
              id={p.id}
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={LIMITS.company + 20}
              value={values.company}
              onChange={update('company')}
              onBlur={blur('company')}
              aria-invalid={p.invalid}
              aria-describedby={p.describedBy}
              className={cn(controlClass, border(p.invalid))}
            />
          )}
        </Field>
        <Field id={id('country')} label="Country" error={errors.country}>
          {(p) => (
            <select
              id={p.id}
              name="country"
              autoComplete="country-name"
              value={values.country}
              onChange={update('country')}
              onBlur={blur('country')}
              aria-invalid={p.invalid}
              aria-describedby={p.describedBy}
              aria-required="true"
              className={cn(controlClass, border(p.invalid), 'appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10')}
              style={{ backgroundImage: chevron }}
            >
              <option value="">Select your country</option>
              {countryOptions.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          )}
        </Field>
      </div>

      <Field id={id('service')} label="Service you need" error={errors.service}>
        {(p) => (
          <select
            id={p.id}
            name="service"
            value={values.service}
            onChange={update('service')}
            onBlur={blur('service')}
            aria-invalid={p.invalid}
            aria-describedby={p.describedBy}
            aria-required="true"
            className={cn(controlClass, border(p.invalid), 'appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10')}
            style={{ backgroundImage: chevron }}
          >
            <option value="">Select a service</option>
            {serviceChoices.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        )}
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id('budget')} label="Estimated budget" hint="A rough range is fine. It helps us suggest the right scope." error={errors.budget}>
          {(p) => (
            <select
              id={p.id}
              name="budget"
              value={values.budget}
              onChange={update('budget')}
              onBlur={blur('budget')}
              aria-invalid={p.invalid}
              aria-describedby={p.describedBy}
              aria-required="true"
              className={cn(controlClass, border(p.invalid), 'appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10')}
              style={{ backgroundImage: chevron }}
            >
              <option value="">Select a range</option>
              {budgetOptions.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          )}
        </Field>
        <Field id={id('timeline')} label="Project timeline" hint="When would you like to launch?" error={errors.timeline}>
          {(p) => (
            <select
              id={p.id}
              name="timeline"
              value={values.timeline}
              onChange={update('timeline')}
              onBlur={blur('timeline')}
              aria-invalid={p.invalid}
              aria-describedby={p.describedBy}
              aria-required="true"
              className={cn(controlClass, border(p.invalid), 'appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10')}
              style={{ backgroundImage: chevron }}
            >
              <option value="">Select a timeline</option>
              {timelineOptions.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          )}
        </Field>
      </div>

      <Field
        id={id('description')}
        label="Project description"
        hint={`What are you trying to achieve, and who is it for? ${descriptionLength}/${LIMITS.description} characters.`}
        error={errors.description}
      >
        {(p) => (
          <textarea
            id={p.id}
            name="description"
            rows={6}
            maxLength={LIMITS.description + 200}
            value={values.description}
            onChange={update('description')}
            onBlur={blur('description')}
            aria-invalid={p.invalid}
            aria-describedby={p.describedBy}
            aria-required="true"
            className={cn(controlClass, border(p.invalid), 'resize-y')}
          />
        )}
      </Field>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id('website')}>Leave this field empty</label>
        <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={update('website')} />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={status === 'submitting'} aria-busy={status === 'submitting'}>
          {status === 'submitting' ? (
            <>
              <LoaderCircle aria-hidden className="size-4 animate-spin" />
              Sending…
            </>
          ) : (
            'Send inquiry'
          )}
        </Button>
        <p className="text-sm text-subtle">
          We use your details only to reply to this inquiry. See our{' '}
          <Link to="/privacy-policy" className="text-muted underline underline-offset-4 hover:text-text">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </form>
  )
}

const chevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239A8C84' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")"
