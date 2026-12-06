import { Link } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageHero } from '@/components/ui/PageHero'
import { ServiceVisual } from '@/components/visuals/ServiceVisual'
import { services } from '@/data/services'
import { cn } from '@/lib/cn'
import { useSeo } from '@/lib/seo'

export default function ServicesPage() {
  useSeo({
    title: 'Services',
    description:
      'Web development, UI/UX design, custom software, AI and automation, and SaaS development from Webnext. Explained in plain language.',
    path: '/services',
  })

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        title="What we build, in plain language."
        lead="Five services, each one explained for people who run businesses rather than write code. If you are unsure which you need, start a conversation and we will help you decide."
      />
      <Container className="pb-24 sm:pb-32">
        <ul className="border-t border-line">
          {services.map((s, i) => (
            <li key={s.slug} className="grid items-center gap-8 border-b border-line py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
              <div className={cn('aspect-[4/3] overflow-hidden rounded-md border border-line lg:col-span-5', i % 2 === 1 && 'lg:order-2 lg:col-start-8')}>
                <ServiceVisual slug={s.slug} />
              </div>
              <div className={cn('lg:col-span-6', i % 2 === 1 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7')}>
                <h2 className="display-3">
                  <Link to={`/services/${s.slug}`} className="hover:text-violet">
                    {s.title}
                  </Link>
                </h2>
                <p className="mt-4 text-[1.05rem] leading-relaxed text-text">{s.summary}</p>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{s.plain}</p>
                <div className="mt-7 flex flex-wrap gap-4">
                  <ButtonLink to={`/services/${s.slug}`} variant="secondary">
                    Learn more
                  </ButtonLink>
                  <ButtonLink to={`/contact?service=${s.slug}`} variant="quiet">
                    {s.ctaLabel}
                  </ButtonLink>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </>
  )
}
