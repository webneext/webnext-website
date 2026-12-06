import { SocialIcon } from '@/components/ui/SocialIcon'
import { founderLabel, type Founder } from '@/data/founders'
import { cn } from '@/lib/cn'

/** 4:5 portrait. Shows the real photo when supplied, otherwise a clearly marked placeholder. */
export function FounderPortrait({ founder, index, className }: { founder: Founder; index: number; className?: string }) {
  const label = founderLabel(founder, index)
  return (
    <div className={cn('relative aspect-[4/5] overflow-hidden rounded-md border border-line bg-ink-900', className)}>
      {founder.photo ? (
        <img
          src={founder.photo.src}
          alt={founder.photo.alt}
          width={founder.photo.width}
          height={founder.photo.height}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      ) : (
        <div role="img" aria-label={`Photo of ${label} to be added`} className="grid-faint flex size-full items-end p-5">
          <p className="text-sm text-subtle">Photograph to be added</p>
        </div>
      )}
    </div>
  )
}

export function FounderLinks({ founder }: { founder: Founder }) {
  const links = [
    founder.linkedin ? ({ label: 'LinkedIn', href: founder.linkedin } as const) : null,
    founder.github ? ({ label: 'GitHub', href: founder.github } as const) : null,
  ].filter((l): l is { label: 'LinkedIn' | 'GitHub'; href: string } => l !== null)
  if (links.length === 0) return null
  const name = founder.name ?? 'this founder'
  return (
    <ul className="flex gap-3">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} on ${l.label} (opens in a new tab)`}
            className="inline-flex size-10 items-center justify-center rounded-full border border-line-strong text-muted transition-colors hover:border-violet/60 hover:text-text"
          >
            <SocialIcon label={l.label} />
          </a>
        </li>
      ))}
    </ul>
  )
}

export function FounderText({ founder, index, full = false }: { founder: Founder; index: number; full?: boolean }) {
  const label = founderLabel(founder, index)
  return (
    <>
      <h3 className="display-3">{label}</h3>
      <p className="mt-2 text-sm text-violet">{founder.role ?? 'Role to be confirmed'}</p>
      <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">
        {founder.bio ?? 'Biography coming soon. Details are added once the founder has confirmed them.'}
      </p>
      {full && founder.responsibilities.length > 0 && (
        <div className="mt-7">
          <p className="text-sm font-medium text-text">Responsibilities</p>
          <ul className="mt-3 space-y-2 text-[0.93rem] text-muted">
            {founder.responsibilities.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}
      {founder.skills.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${label}'s skills`}>
          {founder.skills.map((s) => (
            <li key={s} className="rounded-full border border-line-strong px-3 py-1 text-xs text-muted">
              {s}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
