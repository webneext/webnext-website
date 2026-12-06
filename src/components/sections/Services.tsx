import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { ButtonLink, TextLink } from '@/components/ui/Button'
import { Container, Section } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ServiceVisual } from '@/components/visuals/ServiceVisual'
import { services } from '@/data/services'
import { cn } from '@/lib/cn'

export function Services() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const baseId = useId()
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const current = services[active] ?? services[0]!

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    let next = active
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (active + 1) % services.length
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (active - 1 + services.length) % services.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = services.length - 1
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <Section id="services" labelledBy="services-title" className="border-t border-line bg-ink-900/40">
      <Container>
        <SectionHeading id="services-title" title="Five ways we help you build.">
          Pick the one that matches where you are. Each one starts with a conversation, not a sales pitch.
        </SectionHeading>

        <div className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div
            role="tablist"
            aria-label="Services"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:px-0 lg:pb-0"
          >
            {services.map((s, i) => {
              const selected = i === active
              return (
                <button
                  key={s.slug}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  role="tab"
                  type="button"
                  id={`${baseId}-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={cn(
                    'relative shrink-0 rounded-full border px-5 py-2.5 text-left text-sm font-medium transition-colors lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-0 lg:py-6 lg:text-xl lg:tracking-tight',
                    selected
                      ? 'border-violet bg-violet text-white lg:bg-transparent lg:text-violet'
                      : 'border-line-strong text-muted hover:text-text lg:border-line',
                  )}
                >
                  <span className="lg:pl-5">{s.title}</span>
                  <span
                    aria-hidden
                    className={cn(
                      'absolute inset-y-6 left-0 hidden w-[3px] rounded-full bg-violet transition-opacity duration-200 lg:block',
                      selected ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                </button>
              )
            })}
          </div>

          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-${active}`}
            tabIndex={0}
            className="lg:col-span-8"
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={current.slug}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid gap-8 md:grid-cols-2 md:gap-10"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-md border border-line md:order-2">
                  <ServiceVisual slug={current.slug} />
                </div>
                <div className="md:order-1">
                  <h3 className="display-3">{current.title}</h3>
                  <p className="mt-4 text-[1.05rem] leading-relaxed text-text">{current.summary}</p>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{current.plain}</p>
                  <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-subtle">
                    {current.capabilities.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <ButtonLink to={`/contact?service=${current.slug}`} arrow>
                      {current.ctaLabel}
                    </ButtonLink>
                    <TextLink to={`/services/${current.slug}`}>Read more about {current.title.toLowerCase()}</TextLink>
                  </div>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </Section>
  )
}
