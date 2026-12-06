import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProjectMedia, ProjectMeta } from '@/components/sections/FeaturedWork'
import { Container } from '@/components/ui/Container'
import { PageHero } from '@/components/ui/PageHero'
import { hasCaseStudy, projects } from '@/data/projects'
import { useSeo } from '@/lib/seo'

export default function ProjectsPage() {
  useSeo({
    title: 'Work',
    description: 'Selected projects by Webnext: BeautiSalon, PeoplePay360, Shopflow and Modulyn.',
    path: '/projects',
  })

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Work' }]}
        title="Projects we have built."
        lead="Each project gets a write-up covering the problem, our approach, the solution and the technology. We publish details only once they are verified and cleared for sharing."
      />
      <Container className="pb-24 sm:pb-32">
        <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.slug}>
              <article className="group relative">
                <ProjectMedia project={p} className="aspect-[16/10]" />
                <div className="mt-6">
                  <ProjectMeta project={p} />
                  <h2 className="display-3 mt-3">
                    <Link to={`/projects/${p.slug}`} className="after:absolute after:inset-0 focus-visible:after:rounded-md">
                      {p.name}
                    </Link>
                  </h2>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{p.summary}</p>
                  <p className="mt-5 inline-flex items-center gap-2 text-sm">
                    <span className={hasCaseStudy(p) ? 'text-violet' : 'text-subtle'}>
                      {hasCaseStudy(p) ? 'Read the case study' : 'Case study in preparation'}
                    </span>
                    <ArrowUpRight aria-hidden className="size-4 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text" />
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </>
  )
}
