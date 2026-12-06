import { ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ProjectMedia } from '@/components/sections/FeaturedWork'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageHero } from '@/components/ui/PageHero'
import { engagementLabel, getProject, hasCaseStudy, projects } from '@/data/projects'
import { useSeo } from '@/lib/seo'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)

  useSeo(
    project
      ? {
          title: project.name,
          description: `${project.name}: ${project.kind.toLowerCase()} by Webnext.`,
          path: `/projects/${project.slug}`,
        }
      : { title: 'Project not found', description: 'This project page does not exist.', path: '/projects', noindex: true },
  )

  if (!project) return <NotFound />

  const index = projects.findIndex((p) => p.slug === project.slug)
  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const engagement = engagementLabel[project.engagement]
  const links = [
    project.links?.live ? { label: 'Visit live site', href: project.links.live } : null,
    project.links?.repo ? { label: 'View source', href: project.links.repo } : null,
    project.links?.docs ? { label: 'Read the docs', href: project.links.docs } : null,
  ].filter((l): l is { label: string; href: string } => l !== null)

  const story = [
    { heading: 'The problem', body: project.problem },
    { heading: 'Our approach', body: project.approach },
    { heading: 'The solution', body: project.solution },
    { heading: 'The outcome', body: project.outcome },
  ].filter((s): s is { heading: string; body: string } => Boolean(s.body))

  const facts: Array<{ term: string; detail: string }> = [
    { term: 'Type', detail: project.kind },
    ...(engagement ? [{ term: 'Engagement', detail: engagement }] : []),
    ...(project.year ? [{ term: 'Year', detail: String(project.year) }] : []),
    ...(project.technologies?.length ? [{ term: 'Technologies', detail: project.technologies.join(', ') }] : []),
  ]

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Work', to: '/projects' }, { label: project.name }]}
        title={project.name}
        lead={project.summary}
      />

      <Container className="pb-24 sm:pb-32">
        <ProjectMedia project={project} className="aspect-[16/9]" />
        {!project.screenshots?.length && (
          <p className="mt-4 text-xs text-subtle">Illustration of the kind of system. Real screenshots are added once cleared for publication.</p>
        )}

        <dl className="mt-14 grid gap-x-8 gap-y-6 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.term}>
              <dt className="text-sm text-subtle">{f.term}</dt>
              <dd className="mt-1 text-[1.02rem] font-medium">{f.detail}</dd>
            </div>
          ))}
        </dl>

        {links.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium transition-colors hover:border-violet/60"
                >
                  {l.label}
                  <ArrowUpRight aria-hidden className="size-4" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        {hasCaseStudy(project) ? (
          <div className="mt-20">
            {story.map((s) => (
              <section key={s.heading} className="grid gap-4 border-t border-line py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
                <h2 className="display-3 lg:col-span-4">{s.heading}</h2>
                <p className="prose-body text-[1.05rem] lg:col-span-7 lg:col-start-6">{s.body}</p>
              </section>
            ))}
            {project.features && project.features.length > 0 && (
              <section className="grid gap-4 border-t border-line py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
                <h2 className="display-3 lg:col-span-4">Key features</h2>
                <ul className="space-y-3 lg:col-span-7 lg:col-start-6">
                  {project.features.map((f) => (
                    <li key={f} className="border-b border-line pb-3 text-[1.02rem] text-muted">
                      {f}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        ) : (
          <section aria-labelledby="pending-title" className="mt-20 grid gap-6 border-t border-line pt-12 lg:grid-cols-12 lg:gap-12">
            <h2 id="pending-title" className="display-3 lg:col-span-4">
              Case study in preparation
            </h2>
            <div className="lg:col-span-7 lg:col-start-6">
              <p className="prose-body text-[1.05rem]">
                We publish the problem, our approach, the solution and the technology only after each detail is verified and
                cleared for sharing. We would rather show less than overstate what a project achieved.
              </p>
              <p className="prose-body mt-4 text-[1.05rem]">
                If you would like to know more about {project.name} or similar work, ask us directly.
              </p>
              <div className="mt-8">
                <ButtonLink to="/contact" arrow>
                  Ask about this project
                </ButtonLink>
              </div>
            </div>
          </section>
        )}

        <nav aria-label="More projects" className="mt-24 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
          {prev && prev.slug !== project.slug && (
            <Link to={`/projects/${prev.slug}`} className="group block">
              <span className="text-sm text-subtle">Previous project</span>
              <span className="mt-1 block text-2xl font-semibold tracking-tight transition-colors group-hover:text-violet">{prev.name}</span>
            </Link>
          )}
          {next && next.slug !== project.slug && (
            <Link to={`/projects/${next.slug}`} className="group block sm:text-right">
              <span className="text-sm text-subtle">Next project</span>
              <span className="mt-1 block text-2xl font-semibold tracking-tight transition-colors group-hover:text-violet">{next.name}</span>
            </Link>
          )}
        </nav>
      </Container>
    </>
  )
}
