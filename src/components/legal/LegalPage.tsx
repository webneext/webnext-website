import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { PageHero } from '@/components/ui/PageHero'
import { site } from '@/data/site'

export interface LegalSection {
  heading: string
  body: ReactNode
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export function LegalPage({ title, lead, sections }: { title: string; lead: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: title }]} title={title} lead={lead} />
      <Container className="pb-24 sm:pb-32">
        <p className="border-t border-line pt-6 text-sm text-subtle">Last updated {formatDate(site.legalUpdated)}</p>
        <div className="mt-6 max-w-3xl space-y-12">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-xl font-semibold tracking-tight">{s.heading}</h2>
              <div className="prose-body mt-4 space-y-4 text-[1rem] leading-relaxed [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                {s.body}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </>
  )
}

/** How a visitor can reach us about legal or privacy requests, using only verified details. */
export function ContactLine() {
  return site.email ? (
    <p>
      Email us at{' '}
      <a href={`mailto:${site.email}`} className="text-text underline underline-offset-4">
        {site.email}
      </a>
      .
    </p>
  ) : (
    <p>
      Use the{' '}
      <Link to="/contact" className="text-text underline underline-offset-4">
        inquiry form
      </Link>{' '}
      on our contact page and mention that your message concerns privacy.
    </p>
  )
}
