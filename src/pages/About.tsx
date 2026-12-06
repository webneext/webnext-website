import { FounderLinks, FounderPortrait, FounderText } from '@/components/founders/FounderParts'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { Container } from '@/components/ui/Container'
import { PageHero } from '@/components/ui/PageHero'
import { founders } from '@/data/founders'
import { principles } from '@/data/process'
import { cn } from '@/lib/cn'
import { useSeo } from '@/lib/seo'

export default function About() {
  useSeo({
    title: 'About',
    description:
      'Webnext is a software studio led by three founders. Meet the team and learn how we approach design, engineering and long-term product support.',
    path: '/about',
  })

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        title="A small studio with a clear way of working."
        lead="Webnext designs and builds websites, custom software, SaaS products and automation. We are led by three founders and work with businesses in India and around the world."
      />

      <Container className="pb-24 sm:pb-32">
        <div className="grid gap-12 border-t border-line pt-16 lg:grid-cols-12 lg:gap-12">
          <h2 className="display-3 lg:col-span-4">What we believe</h2>
          <ul className="lg:col-span-7 lg:col-start-6">
            {principles.map((p) => (
              <li key={p.title} className="border-b border-line py-6 first:pt-0">
                <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <section aria-labelledby="founders-about-title" className="border-t border-line bg-ink-900/40 py-24 sm:py-32">
        <Container>
          <h2 id="founders-about-title" className="display-2 max-w-[16ch] text-balance">
            The three founders.
          </h2>
          <ul className="mt-16 space-y-20 lg:mt-24 lg:space-y-28">
            {founders.map((f, i) => (
              <li key={f.slot}>
                <article className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
                  <FounderPortrait
                    founder={f}
                    index={i}
                    className={cn('max-w-sm lg:col-span-4', i % 2 === 1 ? 'lg:order-2 lg:col-start-9' : 'lg:col-start-1')}
                  />
                  <div className={cn('lg:col-span-7', i % 2 === 1 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-6')}>
                    <FounderText founder={f} index={i} full />
                    <div className="mt-8">
                      <FounderLinks founder={f} />
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FinalCTA />
    </>
  )
}
