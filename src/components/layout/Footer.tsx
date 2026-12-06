import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { SocialIcon } from '@/components/ui/SocialIcon'
import { Wordmark } from '@/components/ui/Wordmark'
import { legalNav, mainNav, site } from '@/data/site'
import { services } from '@/data/services'

const linkClass = 'text-sm text-muted transition-colors hover:text-text'

export function Footer() {
  const hasDirectContact = Boolean(site.email || site.phone || site.location)

  return (
    <footer className="border-t border-line bg-ink-950">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Wordmark />
            <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-muted">{site.tagline}</p>
            {site.socials.length > 0 && (
              <ul className="mt-8 flex gap-3" aria-label="Social profiles">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Webnext on ${s.label} (opens in a new tab)`}
                      className="inline-flex size-10 items-center justify-center rounded-full border border-line-strong text-muted transition-colors hover:border-violet/60 hover:text-text"
                    >
                      <SocialIcon label={s.label} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="text-sm font-semibold text-text">Navigate</h2>
              <ul className="mt-5 space-y-3">
                {mainNav.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-text">Services</h2>
              <ul className="mt-5 space-y-3">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className={linkClass}>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-sm font-semibold text-text">Contact</h2>
              <ul className="mt-5 space-y-3">
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`} className={`${linkClass} inline-flex items-center gap-2`}>
                      <Mail aria-hidden className="size-4 shrink-0" />
                      {site.email}
                    </a>
                  </li>
                )}
                {site.phone && (
                  <li>
                    <a href={`tel:${site.phone.replace(/\s/g, '')}`} className={`${linkClass} inline-flex items-center gap-2`}>
                      <Phone aria-hidden className="size-4 shrink-0" />
                      {site.phone}
                    </a>
                  </li>
                )}
                {site.location && (
                  <li className="inline-flex items-start gap-2 text-sm text-muted">
                    <MapPin aria-hidden className="mt-0.5 size-4 shrink-0" />
                    {site.location}
                  </li>
                )}
                {!hasDirectContact && (
                  <li className="text-sm leading-relaxed text-muted">
                    Tell us about your project through the{' '}
                    <Link to="/contact" className="text-text underline decoration-line-strong underline-offset-4 hover:decoration-violet">
                      inquiry form
                    </Link>
                    .
                  </li>
                )}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-subtle">© {new Date().getFullYear()} Webnext. All rights reserved.</p>
          <ul className="flex gap-6">
            {legalNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-sm text-subtle transition-colors hover:text-text">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  )
}
