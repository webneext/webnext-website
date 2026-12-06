import { Check } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageHero } from '@/components/ui/PageHero'
import { ServiceVisual } from '@/components/visuals/ServiceVisual'
import { getService, services } from '@/data/services'
import { site } from '@/data/site'
import { useSeo } from '@/lib/seo'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getService(slug)

  useSeo(
    service
      ? {
          title: service.title,
          description: service.seoDescription,
          path: `/services/${service.slug}`,
          jsonLd: [
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: service.title,
              description: service.seoDescription,
              provider: { '@type': 'Organization', name: site.name, url: site.url },
              url: `${site.url}/services/${service.slug}`,
            },
          ],
        }
      : { title: 'Service not found', description: 'This service page does not exist.', path: '/services', noindex: true },
  )

  if (!service) return <NotFound />
  const others = services.filter((s) => s.slug !== service.slug)

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: service.title }]}
        title={service.title}
        lead={service.summary}
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to={`/contact?service=${service.slug}`} size="lg" arrow>
            {service.ctaLabel}
          </ButtonLink>
        </div>
      </PageHero>

      <Container className="pb-24 sm:pb-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="aspect-[4/3] overflow-hidden rounded-md border border-line lg:col-span-6">
            <ServiceVisual slug={service.slug} />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="display-3">What this means for your business</h2>
            <p className="prose-body mt-5">{service.plain}</p>
            <h3 className="mt-10 text-lg font-semibold tracking-tight">A good fit if</h3>
            <ul className="mt-4 space-y-3">
              {service.goodFit.map((g) => (
                <li key={g} className="flex gap-3 text-[0.95rem] leading-snug text-muted">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-violet" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 grid gap-12 border-t border-line pt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="display-3">What you receive</h2>
          </div>
          <ul className="border-t border-line lg:col-span-6 lg:col-start-7 lg:border-t-0">
            {service.deliverables.map((d) => (
              <li key={d} className="border-b border-line py-5 text-[1.02rem] leading-snug first:border-t first:border-line lg:first:border-t-0 lg:first:pt-0">
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-24 grid gap-8 border-t border-line pt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="display-3">Technical capabilities</h2>
            <p className="prose-body mt-4">For your developers or technical advisors.</p>
          </div>
          <ul className="flex flex-wrap content-start gap-3 lg:col-span-6 lg:col-start-7">
            {service.capabilities.map((c) => (
              <li key={c} className="rounded-full border border-line-strong px-4 py-2 text-sm text-muted">
                {c}
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Other services" className="mt-24 border-t border-line pt-12">
          <h2 className="text-lg font-semibold tracking-tight">Other services</h2>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="text-muted underline decoration-line-strong underline-offset-[6px] transition-colors hover:text-text hover:decoration-violet">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <FinalCTA />
    </>
  )
}
