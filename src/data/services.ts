export type ServiceSlug =
  | 'web-development'
  | 'ui-ux-design'
  | 'custom-software-development'
  | 'ai-automation'
  | 'saas-development'

export interface Service {
  slug: ServiceSlug
  title: string
  /** One line a non-technical owner can repeat to a colleague. */
  summary: string
  /** Plain-language explanation. */
  plain: string
  /** Situations where this service is the right call. */
  goodFit: string[]
  /** What the client actually receives. */
  deliverables: string[]
  /** Technical capabilities, kept short. */
  capabilities: string[]
  ctaLabel: string
  seoDescription: string
}

export const services: Service[] = [
  {
    slug: 'web-development',
    title: 'Web Development',
    summary: 'Fast, search-friendly websites and web apps your customers can rely on.',
    plain:
      'We build the site or web application your business runs on: pages that load quickly, work on every screen size and are simple for your team to keep up to date.',
    goodFit: [
      'You need a business site that explains what you do and brings in enquiries',
      'Your current site is slow, outdated or hard to change',
      'You want a web app for customers or staff, not just a brochure',
    ],
    deliverables: [
      'A production website or web app on your own domain',
      'Content structure your team can edit without a developer',
      'Search and sharing metadata set up correctly',
      'Handover notes so nothing lives only in our heads',
    ],
    capabilities: ['React and TypeScript', 'Responsive layouts', 'Accessibility', 'Performance tuning', 'API integration'],
    ctaLabel: 'Plan a website',
    seoDescription:
      'Web development by Webnext: fast, accessible, search-friendly websites and web applications built with React and TypeScript.',
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    summary: 'Interfaces designed around how your customers actually use them.',
    plain:
      'Before anything is built, we work out what people need to do and design the screens that let them do it with the least effort. You approve the design before development starts.',
    goodFit: [
      'People struggle to use your product or drop off partway through',
      'You have an idea but no clear picture of the screens yet',
      'You want one consistent look across your site and product',
    ],
    deliverables: [
      'User flows that map the key tasks',
      'Wireframes, then high-fidelity screens',
      'A reusable design system: colours, type, components',
      'Developer-ready specs so the build matches the design',
    ],
    capabilities: ['User flows', 'Wireframing', 'Prototyping', 'Design systems', 'Accessibility review'],
    ctaLabel: 'Discuss your design',
    seoDescription:
      'UI/UX design by Webnext: user flows, wireframes, prototypes and design systems that make digital products easy to use.',
  },
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    summary: 'Software shaped to your process, instead of a process bent around software.',
    plain:
      'When off-the-shelf tools do not fit how you work, we build software that does: internal tools, dashboards, back-office systems and the APIs that connect them.',
    goodFit: [
      'Your team relies on spreadsheets and manual hand-offs',
      'Off-the-shelf tools cover most of your needs, but not the important part',
      'Systems you already use need to talk to each other',
    ],
    deliverables: [
      'Working software built in reviewable increments',
      'Documented APIs and data models',
      'Automated tests around the critical paths',
      'Deployment setup and runbook',
    ],
    capabilities: ['TypeScript and Node.js', 'REST APIs', 'Database design', 'Authentication and roles', 'Third-party integrations'],
    ctaLabel: 'Describe your system',
    seoDescription:
      'Custom software development by Webnext: internal tools, dashboards, back-office systems and APIs built around your business process.',
  },
  {
    slug: 'ai-automation',
    title: 'AI & Automation',
    summary: 'Remove repetitive work with automation, and use AI where it earns its place.',
    plain:
      'We find the repetitive tasks that eat your team’s time, then automate them. Where AI genuinely helps, such as drafting, sorting or searching, we add it with clear limits and a human check.',
    goodFit: [
      'People copy data between tools every day',
      'Requests, documents or emails need sorting before anyone can act on them',
      'You want to try AI but need it to be dependable and reviewable',
    ],
    deliverables: [
      'A written map of the workflow before we automate it',
      'Automations with logging, so you can see what ran',
      'Human-approval steps where a mistake would be costly',
      'Documentation for the people who will operate it',
    ],
    capabilities: ['Workflow automation', 'LLM integration', 'Document processing', 'Webhooks and queues', 'Monitoring and logging'],
    ctaLabel: 'Find what to automate',
    seoDescription:
      'AI and automation by Webnext: workflow automation and carefully scoped AI features that reduce repetitive work for business teams.',
  },
  {
    slug: 'saas-development',
    title: 'SaaS Development',
    summary: 'Subscription software, taken from first idea to a product people can sign up for.',
    plain:
      'We help you turn a product idea into a working subscription service: the accounts, billing, admin tools and infrastructure behind it, built so it can grow after launch.',
    goodFit: [
      'You are launching a product and need a technical partner',
      'You have a prototype that now needs to become a real, supported service',
      'You want a codebase your next hires can work in',
    ],
    deliverables: [
      'A scoped first release that proves the idea',
      'Accounts, roles and subscription-ready architecture',
      'An admin area to manage users and content',
      'A roadmap for what to build after launch',
    ],
    capabilities: ['Multi-tenant architecture', 'Authentication', 'Billing integration', 'Admin dashboards', 'Cloud deployment'],
    ctaLabel: 'Scope your product',
    seoDescription:
      'SaaS development by Webnext: from product idea to a launched, maintainable subscription service with accounts, billing and admin tools.',
  },
]

export const getService = (slug: string | undefined): Service | undefined =>
  services.find((s) => s.slug === slug)
