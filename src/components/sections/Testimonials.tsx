import { Container, Section } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { testimonials } from '@/data/testimonials'

/** Renders nothing until at least one approved testimonial exists in data/testimonials.ts. */
export function Testimonials() {
  if (testimonials.length === 0) return null
  return (
    <Section labelledBy="testimonials-title" className="border-t border-line">
      <Container>
        <SectionHeading id="testimonials-title" title="What clients say." />
        <ul className="mt-16 grid gap-14 lg:grid-cols-2">
          {testimonials.map((t) => (
            <li key={`${t.name}-${t.company}`}>
              <figure>
                <blockquote className="text-2xl font-medium leading-snug tracking-tight text-balance sm:text-[1.7rem]">
                  <p>“{t.quote}”</p>
                </blockquote>
                <figcaption className="mt-6 text-sm text-muted">
                  <span className="font-medium text-text">{t.name}</span>, {t.role}, {t.company}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
