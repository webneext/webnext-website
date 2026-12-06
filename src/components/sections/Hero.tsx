import { m, useReducedMotion } from 'framer-motion'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { HeroComposition } from '@/components/visuals/HeroComposition'

export function Hero() {
  const reduce = useReducedMotion()
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-36 lg:pb-32 lg:pt-44">
      <div aria-hidden className="grid-faint pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_30%,black,transparent)]" />
      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <m.h1
              id="hero-title"
              className="display-1 max-w-[13ch] text-balance sm:max-w-[14ch]"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              Turning Ideas Into Powerful Digital Solutions.
            </m.h1>
            <m.p
              className="lead mt-8"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              Webnext helps businesses grow through considered design, dependable software development and intelligent
              automation. We start with what your business needs, then build the product that delivers it.
            </m.p>
            <m.div
              className="mt-10 flex flex-col gap-3 sm:flex-row"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              <ButtonLink to="/contact" size="lg" arrow>
                Start a Project
              </ButtonLink>
              <ButtonLink to="/projects" size="lg" variant="secondary">
                Explore Our Work
              </ButtonLink>
            </m.div>
          </div>

          <div className="lg:col-span-5 lg:pl-4">
            <HeroComposition />
          </div>
        </div>
      </Container>
    </section>
  )
}
