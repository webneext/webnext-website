export interface ProcessStage {
  name: string
  happens: string
  receive: string[]
}

export const processStages: ProcessStage[] = [
  {
    name: 'Discovery',
    happens: 'We learn how your business works, who the product is for, and what success would look like for you.',
    receive: ['A written summary of goals, users and constraints', 'A list of open questions and risks'],
  },
  {
    name: 'Strategy',
    happens: 'We decide what to build first, what to leave for later, and which technology fits the job.',
    receive: ['A scoped first release', 'A plan with milestones and a clear cost range'],
  },
  {
    name: 'Design',
    happens: 'We map the user journeys, sketch the screens, then design them in detail for your review.',
    receive: ['Flows and wireframes', 'Final screens and a clickable prototype you can approve'],
  },
  {
    name: 'Development',
    happens: 'We build in short increments and show working software regularly, not at the very end.',
    receive: ['Regular demos on a live staging site', 'Readable, documented code you own'],
  },
  {
    name: 'Testing',
    happens: 'We test on real devices and browsers, check accessibility and performance, and fix what we find.',
    receive: ['A test summary of what was checked and fixed', 'A launch checklist agreed with you'],
  },
  {
    name: 'Launch & Support',
    happens: 'We take it live, watch it closely at first, and stay available as the product evolves.',
    receive: ['Production deployment and handover documentation', 'An agreed support arrangement after launch'],
  },
]

export interface Principle {
  title: string
  body: string
}

export const principles: Principle[] = [
  {
    title: 'Business first',
    body: 'We start from what the business needs to achieve, then choose the technology. Not the other way round.',
  },
  {
    title: 'Purposeful design',
    body: 'Every screen has a job. If an element does not help someone understand or act, it does not ship.',
  },
  {
    title: 'Maintainable engineering',
    body: 'Typed, tested, documented code that another developer can pick up without calling us.',
  },
  {
    title: 'Transparent communication',
    body: 'Plain language, regular demos, and early notice when scope, cost or timing is at risk.',
  },
  {
    title: 'Long-term support',
    body: 'Launch is the start. We stay on hand to fix, improve and extend what we build.',
  },
]
