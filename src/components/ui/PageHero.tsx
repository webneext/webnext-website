import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Container } from './Container'

interface Crumb {
  label: string
  to?: string
}

interface PageHeroProps {
  title: ReactNode
  lead?: ReactNode
  crumbs?: Crumb[]
  children?: ReactNode
}

/** Opening block for inner pages: optional breadcrumb, h1 and lead. */
export function PageHero({ title, lead, crumbs, children }: PageHeroProps) {
  return (
    <section className="relative pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pb-24">
      <Container>
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-subtle">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {c.to ? (
                    <Link to={c.to} className="transition-colors hover:text-text">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-muted">
                      {c.label}
                    </span>
                  )}
                  {i < crumbs.length - 1 && <span aria-hidden>/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="display-1 max-w-[18ch] text-balance">{title}</h1>
        {lead && <p className="lead mt-8">{lead}</p>}
        {children}
      </Container>
    </section>
  )
}
