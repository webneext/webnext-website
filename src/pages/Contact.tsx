import { Mail, MapPin, Phone } from 'lucide-react'
import { InquiryForm } from '@/components/contact/InquiryForm'
import { Container } from '@/components/ui/Container'
import { PageHero } from '@/components/ui/PageHero'
import { site } from '@/data/site'
import { useSeo } from '@/lib/seo'

const nextSteps = [
  'We read your inquiry and reply to your email with any questions.',
  'If it looks like a fit, we arrange a call to understand your goals.',
  'You receive a written proposal with scope, timeline and cost range.',
]

export default function Contact() {
  useSeo({
    title: 'Contact',
    description: 'Start a project with Webnext. Tell us about your idea, goals and timeline and we will reply with honest next steps.',
    path: '/contact',
  })

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        title="Start a project with us."
        lead="Tell us what you want to build. The more context you give, the more useful our first reply will be."
      />
      <Container className="pb-24 sm:pb-32">
        <div className="grid gap-16 border-t border-line pt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <InquiryForm />
          </div>

          <aside aria-label="What happens next" className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-lg font-semibold tracking-tight">What happens next</h2>
            <ol className="mt-5 space-y-5">
              {nextSteps.map((s, i) => (
                <li key={s} className="flex gap-4 text-[0.95rem] leading-snug text-muted">
                  <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full border border-line-strong text-xs tabular-nums text-subtle">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>

            {(site.email || site.phone || site.location) && (
              <div className="mt-12 border-t border-line pt-8">
                <h2 className="text-lg font-semibold tracking-tight">Prefer to reach us directly?</h2>
                <ul className="mt-5 space-y-3 text-[0.95rem]">
                  {site.email && (
                    <li>
                      <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 text-muted transition-colors hover:text-text">
                        <Mail aria-hidden className="size-4" />
                        {site.email}
                      </a>
                    </li>
                  )}
                  {site.phone && (
                    <li>
                      <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-3 text-muted transition-colors hover:text-text">
                        <Phone aria-hidden className="size-4" />
                        {site.phone}
                      </a>
                    </li>
                  )}
                  {site.location && (
                    <li className="inline-flex items-start gap-3 text-muted">
                      <MapPin aria-hidden className="mt-0.5 size-4" />
                      {site.location}
                    </li>
                  )}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </Container>
    </>
  )
}
