import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/Button'
import { Container, Section } from '@/components/ui/Container'
import { services } from '@/data/services'

export function FinalCTA() {
  return (
    <Section id="start" labelledBy="cta-title" className="relative overflow-hidden border-t border-line">
      <div aria-hidden className="grid-faint pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_70%_at_20%_60%,black,transparent)]" />
      <Container className="relative">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 id="cta-title" className="display-1 max-w-[15ch] text-balance">
              Tell us what you want to build.
            </h2>
            <p className="lead mt-8">
              A few details about your idea, your goals and your timeline are enough to start. We read every inquiry and
              reply with honest next steps.
            </p>
            <div className="mt-10">
              <ButtonLink to="/contact" size="lg" arrow>
                Start a Project
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-sm font-medium text-text">Or begin with the kind of work you need</p>
            <ul className="mt-4 border-t border-line">
              {services.map((s) => (
                <li key={s.slug} className="border-b border-line">
                  <Link
                    to={`/contact?service=${s.slug}`}
                    className="group flex items-center justify-between py-4 text-[0.98rem] text-muted transition-colors hover:text-text"
                  >
                    {s.title}
                    <ArrowUpRight aria-hidden className="size-4 opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  )
}
