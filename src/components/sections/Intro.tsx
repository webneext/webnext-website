import { Container, Section } from '@/components/ui/Container'

const points = [
  {
    term: 'Thoughtful engineering',
    detail: 'We choose proven tools, write typed and documented code, and leave you with something your next developer can understand.',
  },
  {
    term: 'Reliable execution',
    detail: 'Clear scope, regular demos and honest updates. If something puts the timeline or budget at risk, you hear it from us first.',
  },
  {
    term: 'Business-focused solutions',
    detail: 'Every decision traces back to a business goal, such as more enquiries, less manual work or a product customers can use.',
  },
]

export function Intro() {
  return (
    <Section labelledBy="intro-title" className="border-t border-line">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h2 id="intro-title" className="display-2 text-balance">
              A small studio that treats your product like its own.
            </h2>
            <p className="lead mt-8">
              Webnext is a software development and digital solutions studio led by three founders. We design and build
              websites, custom software, SaaS products and automation for businesses in India and around the world.
            </p>
          </div>

          <dl className="lg:col-span-5 lg:col-start-8">
            {points.map((p, i) => (
              <div key={p.term} className={`py-7 ${i === 0 ? 'border-y' : 'border-b'} border-line`}>
                <dt className="text-lg font-semibold tracking-tight">{p.term}</dt>
                <dd className="mt-2 text-[0.95rem] leading-relaxed text-muted">{p.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  )
}
