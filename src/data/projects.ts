/**
 * Project content.
 *
 * Only facts supplied by the Webnext team belong here. The four entries below
 * carry just what is known: name, kind of project and one-line description.
 *
 * Every other field is optional. Components render a section only when its field
 * has content, so adding a real `problem`, `screenshots` or `links.live` will
 * make it appear without code changes. Do not add numbers, client names or
 * features that have not been verified.
 */

/** 'client' = commissioned work, 'internal' = built by Webnext for itself, 'unspecified' = not confirmed yet. */
export type Engagement = 'client' | 'internal' | 'unspecified'

export interface Screenshot {
  /** Path under /public, e.g. /projects/beautisalon/dashboard.webp */
  src: string
  alt: string
  width: number
  height: number
}

export type ProjectVisualKey = 'booking' | 'api' | 'commerce' | 'toolkit'

export interface Project {
  slug: string
  name: string
  kind: string
  summary: string
  engagement: Engagement
  visual: ProjectVisualKey
  /** Verified facts only. */
  problem?: string
  approach?: string
  solution?: string
  outcome?: string
  technologies?: string[]
  features?: string[]
  screenshots?: Screenshot[]
  links?: { live?: string; repo?: string; docs?: string }
  /** Year the project shipped, only if confirmed. */
  year?: number
}

export const projects: Project[] = [
  {
    slug: 'beautisalon',
    name: 'BeautiSalon',
    kind: 'Booking and management platform',
    summary: 'A salon booking and management platform.',
    engagement: 'unspecified',
    visual: 'booking',
  },
  {
    slug: 'peoplepay360',
    name: 'PeoplePay360',
    kind: 'Backend and API project',
    summary: 'A backend and API project.',
    engagement: 'unspecified',
    visual: 'api',
  },
  {
    slug: 'shopflow',
    name: 'Shopflow',
    kind: 'E-commerce backend',
    summary: 'An e-commerce backend project.',
    engagement: 'unspecified',
    visual: 'commerce',
  },
  {
    slug: 'modulyn',
    name: 'Modulyn',
    kind: 'TypeScript developer toolkit',
    summary: 'A TypeScript developer toolkit.',
    engagement: 'unspecified',
    visual: 'toolkit',
    technologies: ['TypeScript'],
  },
]

export const getProject = (slug: string | undefined): Project | undefined =>
  projects.find((p) => p.slug === slug)

export const engagementLabel: Record<Engagement, string | null> = {
  client: 'Client project',
  internal: 'Internal project',
  unspecified: null,
}

/** True when a project has enough verified material to show a full case study. */
export const hasCaseStudy = (p: Project): boolean =>
  Boolean(p.problem || p.approach || p.solution || p.outcome)
