import { FounderLinks, FounderPortrait, FounderText } from '@/components/founders/FounderParts'
import { TextLink } from '@/components/ui/Button'
import { Container, Section } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { founders } from '@/data/founders'
import { cn } from '@/lib/cn'

export function Founders() {
  return (
    <Section id="founders" labelledBy="founders-title" className="border-t border-line bg-ink-900/40">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="founders-title" title="Three founders, one studio." className="lg:col-span-7" />
          <p className="max-w-md text-[0.95rem] leading-relaxed text-muted lg:col-span-4 lg:col-start-9">
            The people behind Webnext. Full profiles, including responsibilities and links, are on the{' '}
            <TextLink to="/about" className="inline">
              About page
            </TextLink>
            .
          </p>
        </div>

        <ul className="mt-16 grid gap-14 md:grid-cols-3 md:gap-8 lg:mt-24 lg:gap-10">
          {founders.map((f, i) => (
            <li key={f.slot} className={cn(i === 1 && 'md:mt-16', i === 2 && 'md:mt-32')}>
              <article>
                <FounderPortrait founder={f} index={i} />
                <div className="mt-6">
                  <FounderText founder={f} index={i} />
                  <div className="mt-6">
                    <FounderLinks founder={f} />
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
