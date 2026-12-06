import { m, useReducedMotion, type Variants } from 'framer-motion'

/**
 * Hero artwork: an idea (the brief) becomes a designed interface (the window)
 * which is backed by typed code (the snippet). Drawn in markup, not a screenshot.
 * Sizes use container query units so the whole composition scales as one piece.
 */

const slots = [
  { time: '09:30', title: 'Consultation', who: 'AK', tone: 'bg-sky', state: 'Confirmed' },
  { time: '10:15', title: 'Cut and finish', who: 'RM', tone: 'bg-violet', state: 'Confirmed' },
  { time: '11:30', title: 'Colour treatment', who: 'SD', tone: 'bg-violet', state: 'Held' },
  { time: '13:00', title: 'Facial', who: 'AK', tone: 'bg-sky', state: 'Confirmed' },
] as const

export function HeroComposition() {
  const reduce = useReducedMotion()

  const layer = (delay: number, y = 12): Variants => ({
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] } },
  })

  const draw: Variants = {
    hidden: reduce ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 },
    show: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: { duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.35 + i * 0.09, ease: 'easeInOut' },
    }),
  }

  return (
    <figure className="m-0">
      <div
        role="img"
        aria-label="Illustration: a written project brief, a sketch, a finished appointment-scheduling interface and a snippet of typed code, layered together."
        className="relative mx-auto aspect-[1/1.04] w-full max-w-[560px] [container-type:inline-size]"
      >
        <m.div initial="hidden" animate="show" className="absolute inset-0" aria-hidden>
          {/* Sketch layer: the ghost of the idea behind the finished interface */}
          <svg viewBox="0 0 100 104" className="absolute inset-0 size-full" fill="none">
            <g transform="translate(0 8)">
            <m.rect
              custom={0}
              variants={draw}
              x="8"
              y="14"
              width="80"
              height="66"
              rx="1.2"
              stroke="var(--color-sky)"
              strokeOpacity="0.55"
              strokeWidth="0.35"
              strokeDasharray="1.4 1.4"
            />
            <m.path custom={1} variants={draw} d="M8 24h80" stroke="var(--color-sky)" strokeOpacity="0.4" strokeWidth="0.3" strokeDasharray="1.4 1.4" />
            <m.path custom={2} variants={draw} d="M24 24v56" stroke="var(--color-sky)" strokeOpacity="0.4" strokeWidth="0.3" strokeDasharray="1.4 1.4" />
            <m.path custom={3} variants={draw} d="M24 38h64M24 52h64M24 66h64" stroke="var(--color-sky)" strokeOpacity="0.3" strokeWidth="0.3" strokeDasharray="1.4 1.4" />
            {/* Measurement ticks */}
            <m.path custom={4} variants={draw} d="M8 10.5h80M8 9v3M88 9v3" stroke="var(--color-violet-soft)" strokeOpacity="0.7" strokeWidth="0.3" />
            <m.path custom={5} variants={draw} d="M4 14v66M2.5 14h3M2.5 80h3" stroke="var(--color-violet-soft)" strokeOpacity="0.7" strokeWidth="0.3" />
            </g>
          </svg>

          {/* Finished interface */}
          <m.div
            variants={layer(0.9, 16)}
            className="absolute overflow-hidden rounded-[1.4cqw] border border-line-strong bg-white shadow-[0_2.5cqw_6cqw_-1cqw_rgb(83_62_53/0.14)]"
            style={{ left: '12%', top: '24%', width: '80%', height: '58%' }}
          >
            <div className="flex items-center justify-between border-b border-line px-[3.2cqw] py-[2.2cqw]">
              <div>
                <p className="text-[max(0.7rem,2.9cqw)] font-semibold leading-none tracking-tight text-text">Today’s schedule</p>
                <p className="mt-[0.8cqw] text-[max(0.58rem,2.2cqw)] leading-none text-subtle">Saturday, 4 appointments</p>
              </div>
              <span className="rounded-full bg-violet px-[2.4cqw] py-[1cqw] text-[max(0.58rem,2.2cqw)] font-medium leading-none text-white">
                New booking
              </span>
            </div>
            <ul className="divide-y divide-line">
              {slots.map((s) => (
                <li key={s.time} className="flex items-center gap-[2.6cqw] px-[3.2cqw] py-[2.35cqw]">
                  <span className="w-[8cqw] text-[max(0.6rem,2.3cqw)] tabular-nums leading-none text-subtle">{s.time}</span>
                  <span className={`h-[5.4cqw] w-[0.7cqw] rounded-full ${s.tone}`} />
                  <span className="flex-1 truncate text-[max(0.64rem,2.55cqw)] leading-none text-text">{s.title}</span>
                  <span className="hidden text-[max(0.56rem,2.1cqw)] leading-none text-subtle min-[420px]:inline">{s.state}</span>
                  <span className="flex size-[5.2cqw] items-center justify-center rounded-full bg-ink-700 text-[max(0.48rem,1.8cqw)] font-medium leading-none text-muted">
                    {s.who}
                  </span>
                </li>
              ))}
            </ul>
          </m.div>

          {/* The brief: where the idea starts */}
          <m.div
            variants={layer(0.1, 10)}
            className="absolute rounded-[1.2cqw] border border-line-strong bg-white p-[3cqw]"
            style={{ left: '0%', top: '1.5%', width: '49%' }}
          >
            <p className="text-[max(0.58rem,2.2cqw)] font-medium leading-none text-violet">The brief</p>
            <p className="mt-[1.8cqw] text-[max(0.66rem,2.7cqw)] leading-[1.45] tracking-tight text-text">
              Let customers book a time. Let staff run the day.
            </p>
          </m.div>

          {/* The engineering: typed code behind the interface */}
          <m.div
            variants={layer(1.5, 14)}
            className="absolute rounded-[1.2cqw] border border-line-strong bg-white p-[3cqw] shadow-[0_2cqw_5cqw_-1cqw_rgb(83_62_53/0.14)]"
            style={{ left: '38%', top: '76%', width: '62%' }}
          >
            <pre className="m-0 overflow-hidden font-mono text-[max(0.56rem,2.15cqw)] leading-[1.6] text-muted">
              <span className="text-rose-dark">type</span> Booking = {'{'}
              {'\n'}  service: <span className="text-violet">ServiceId</span>
              {'\n'}  start: <span className="text-violet">Date</span>
              {'\n'}  status: <span className="text-text">'held' | 'confirmed'</span>
              {'\n'}
              {'}'}
            </pre>
          </m.div>
        </m.div>
      </div>
      <figcaption className="mx-auto mt-5 max-w-[560px] text-xs text-subtle">
        Illustration of how we work: a brief, a sketch, a designed interface and the typed code behind it. Not a client screenshot.
      </figcaption>
    </figure>
  )
}
