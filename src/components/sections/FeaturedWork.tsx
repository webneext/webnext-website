import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { Container, Section } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProjectVisual } from '@/components/visuals/ProjectVisual'
import { engagementLabel, hasCaseStudy, projects, type Project } from '@/data/projects'
import { cn } from '@/lib/cn'

export function ProjectMedia({ project, className }: { project: Project; className?: string }) {
  const shot = project.screenshots?.[0]
  return (
    <div className={cn('overflow-hidden rounded-md border border-line bg-ink-900', className)}>
      {shot ? (
        <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" className="size-full object-cover" />
      ) : (
        <ProjectVisual kind={project.visual} />
      )}
    </div>
  )
}

export function ProjectMeta({ project }: { project: Project }) {
  const label = engagementLabel[project.engagement]
  return (
    <p className="text-sm text-subtle">
      {project.kind}
      {label && <span className="ml-3 rounded-full border border-line-strong px-2.5 py-0.5 text-xs text-muted">{label}</span>}
    </p>
  )
}

function Status({ project }: { project: Project }) {
  if (hasCaseStudy(project)) return <span className="text-sm text-violet">Read the case study</span>
  return <span className="text-sm text-subtle">Case study in preparation</span>
}

export function FeaturedWork() {
  const [lead, ...rest] = projects
  if (!lead) return null

  return (
    <Section id="work" labelledBy="work-title" className="border-t border-line">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="work-title" title="Selected work" className="lg:col-span-7" />
          <p className="max-w-md text-[0.95rem] leading-relaxed text-muted lg:col-span-4 lg:col-start-9">
            Screenshots, links and write-ups are published here as each project is cleared. Projects are labelled as client
            or internal work once confirmed.
          </p>
        </div>

        {/* Lead project */}
        <article className="group relative mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <ProjectMedia project={lead} className="aspect-[16/10] lg:col-span-7" />
          <div className="flex flex-col justify-center lg:col-span-5">
            <ProjectMeta project={lead} />
            <h3 className="display-2 mt-4">
              <Link to={`/projects/${lead.slug}`} className="after:absolute after:inset-0 focus-visible:after:rounded-md">
                {lead.name}
              </Link>
            </h3>
            <p className="prose-body mt-5">{lead.summary}</p>
            <p className="mt-8 inline-flex items-center gap-2">
              <Status project={lead} />
              <ArrowUpRight aria-hidden className="size-4 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text" />
            </p>
          </div>
        </article>

        {/* Supporting projects, staggered */}
        <div className="mt-20 grid gap-14 md:grid-cols-3 md:gap-8 lg:mt-28">
          {rest.map((p, i) => (
            <article key={p.slug} className={cn('group relative', i === 1 && 'md:mt-14', i === 2 && 'md:mt-28')}>
              <ProjectMedia project={p} className="aspect-[4/3]" />
              <div className="mt-6">
                <ProjectMeta project={p} />
                <h3 className="display-3 mt-3">
                  <Link to={`/projects/${p.slug}`} className="after:absolute after:inset-0 focus-visible:after:rounded-md">
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{p.summary}</p>
                <p className="mt-5">
                  <Status project={p} />
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 md:mt-24">
          <ButtonLink to="/projects" variant="secondary" size="lg" arrow>
            See all projects
          </ButtonLink>
        </div>
      </Container>
    </Section>
  )
}
