import { Container, Section } from '@/components/ui/Container'
import { principles } from '@/data/process'

export function Why() {
  return (
    <Section id="why" labelledBy="why-title" className="border-t border-line bg-ink-900/40">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 id="why-title" className="display-2 text-balance">
                How we work, and why it keeps projects on track.
              </h2>
              <p className="lead mt-8">
                Five commitments that shape every project, from the first call to the support that follows launch.
              </p>
            </div>
          </div>

          <ol className="border-t border-line lg:col-span-7">
            {principles.map((p) => (
              <li key={p.title} className="grid gap-3 border-b border-line py-9 sm:grid-cols-5 sm:gap-8 sm:py-11">
                <h3 className="text-2xl font-semibold tracking-[-0.035em] sm:col-span-2">{p.title}</h3>
                <p className="text-[0.98rem] leading-relaxed text-muted sm:col-span-3">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  )
}
