import { m, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Check } from 'lucide-react'
import { useRef } from 'react'
import { Container, Section } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { processStages } from '@/data/process'

export function Process() {
  const reduce = useReducedMotion()
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 70%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <Section id="process" labelledBy="process-title" className="border-t border-line">
      <Container>
        <SectionHeading id="process-title" title="From first conversation to launch, and beyond.">
          Six stages, each with something concrete for you at the end of it.
        </SectionHeading>

        <div className="relative mt-16 lg:mt-24">
          {/* Progress rail */}
          <div aria-hidden className="absolute bottom-0 left-[11px] top-2 w-px bg-line sm:left-[15px]">
            <m.div
              className="h-full w-px origin-top bg-violet"
              style={reduce ? undefined : { scaleY: progress }}
            />
          </div>

          <ol ref={listRef} className="space-y-0">
            {processStages.map((stage, i) => (
              <li key={stage.name} className="relative grid gap-4 pb-14 pl-10 last:pb-0 sm:pl-14 lg:grid-cols-12 lg:gap-10 lg:pb-20">
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 flex size-6 items-center justify-center rounded-full border border-line-strong bg-ink-950 text-[0.68rem] font-semibold tabular-nums text-muted sm:size-8 sm:text-xs"
                >
                  {i + 1}
                </span>
                <h3 className="display-3 lg:col-span-4">
                  <span className="sr-only">Stage {i + 1}: </span>
                  {stage.name}
                </h3>
                <div className="lg:col-span-4">
                  <p className="text-[0.98rem] leading-relaxed text-muted">{stage.happens}</p>
                </div>
                <div className="lg:col-span-4">
                  <p className="text-sm font-medium text-text">You receive</p>
                  <ul className="mt-3 space-y-2.5">
                    {stage.receive.map((r) => (
                      <li key={r} className="flex gap-3 text-[0.93rem] leading-snug text-muted">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-violet" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  )
}
