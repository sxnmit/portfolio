// Everything the site says lives in this file. Edit here, not in the components.

export const site = {
  name: 'Sanmit Singh',
  url: 'https://sanmitsingh.com',
  title: 'Sanmit Singh, software engineer',
  description:
    'Computer science student at McMaster who has interned at Scotiabank as an engineer and a product manager, and builds software for pool halls and tournaments on the side.',
  headline: 'I build software for banks and pool halls.',
  intro:
    "I'm Sanmit, a computer science student at McMaster. I've interned at Scotiabank as both an engineer and a product manager. On my own time I build tools for the pool scene I play in.",
  availability: 'Open to 4-month co-ops starting May 2027',
  email: 'sings246@mcmaster.ca',
  location: 'Toronto, ON',
  linkedin: 'https://linkedin.com/in/sanmit-singh',
  github: 'https://github.com/sxnmit',
  resume: '/resume.pdf',
}

export type Project = {
  /** Pool ball number. Also decides the ball colour on the table. */
  ball: 1 | 2 | 3 | 4 | 5 | 6
  slug: string
  name: string
  what: string
  year: string
  body: string
  stack: string[]
  live?: string
  code?: string
}

export const projects: Project[] = [
  {
    ball: 1,
    slug: 'runout',
    name: 'Runout',
    what: 'Tournament software for pool',
    year: '2026',
    body: 'I built Runout after watching a friend run a tournament off paper and a group chat. I hosted my own tournament on it first. Then another organizer ran the next one on it while I was out of town. Between us it has handled more than $500 in prizes.',
    stack: [],
  },
  {
    ball: 2,
    slug: 'chalk',
    name: 'Chalk',
    what: 'Pool hall management SaaS',
    year: '2026',
    body: 'A multi-tenant B2B app for running a pool hall: live table timers, automatic revenue calculation, and an owner dashboard with peak-hour and rate-tier breakdowns. Built tablet-first for use on the floor, and in front of a pilot customer within a week.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
    live: 'https://chalk-psi.vercel.app',
    code: 'https://github.com/sxnmit/chalk',
  },
  {
    ball: 3,
    slug: 'the-vault',
    name: 'The Vault',
    what: 'A resume you walk through',
    year: '2026',
    body: 'A 3D world with five sealed chambers. Each one holds a puzzle, and each solved puzzle unlocks a chapter of my resume. The character, rooms, signs and sound effects are all generated in code, with no downloaded assets.',
    stack: ['React Three Fiber', 'Rapier', 'Zustand', 'TypeScript'],
    live: 'https://escape-room-portfolio.vercel.app',
    code: 'https://github.com/sxnmit/escape-room-portfolio',
  },
  {
    ball: 4,
    slug: 'nexus',
    name: 'Nexus',
    what: 'An assistant that grades itself',
    year: '2026',
    body: 'A Telegram assistant that manages my Todoist tasks. Every night it reviews its own replies and revises its logic where it got something wrong. A LangGraph agent loop behind a FastAPI backend.',
    stack: ['Python', 'LangGraph', 'FastAPI', 'Todoist API'],
    code: 'https://github.com/sxnmit/nexus',
  },
  {
    ball: 5,
    slug: 'signal',
    name: 'Signal',
    what: 'A daily news digest by email',
    year: '2026',
    body: 'A background Python agent that pulls from NewsAPI, RSS feeds and the Claude API web search tool, then emails a categorized digest on a schedule I set.',
    stack: ['Python', 'Claude API', 'NewsAPI', 'RSS'],
    code: 'https://github.com/sxnmit/signal',
  },
  {
    ball: 6,
    slug: 'macify',
    name: 'Macify',
    what: 'Shortcuts for McMaster sites',
    year: '2026',
    body: "A Chrome extension that adds cross-site shortcuts and in-page guidance to Mosaic and OSCARplus, McMaster's older student systems.",
    stack: ['Chrome extension', 'JavaScript', 'CSS'],
    code: 'https://github.com/sxnmit/macify',
  },
]

export type Role = {
  company: string
  role: string
  place: string
  from: string
  to: string
  points: string[]
  stack: string[]
}

export const roles: Role[] = [
  {
    company: 'McMaster Engineering Society',
    role: 'Software Developer',
    place: 'Hamilton, ON',
    from: 'Sep 2026',
    to: 'Now',
    points: [
      "Building the society's event ticketing platform, which handles registration and ticket sales for events including the Iron Ring Ceremony.",
      'Working with a team of student developers in an Agile workflow to design and ship new features.',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
  },
  {
    company: 'Scotiabank',
    role: 'Software Engineer Intern',
    place: 'Toronto, ON',
    from: 'May 2026',
    to: 'Sep 2026',
    points: [
      'Built a new onboarding experience for a client-facing platform with millions of users, as the only intern on the initiative.',
      'Led a six-person intern team building agentic workflows and RAG pipelines in LangGraph to speed up architecture work for internal engineering teams.',
    ],
    stack: ['TypeScript', 'Python', 'React', 'LangGraph', 'Docker', 'SQL'],
  },
  {
    company: 'Scotiabank',
    role: 'Product Management Intern',
    place: 'Toronto, ON',
    from: 'Jan 2026',
    to: 'Apr 2026',
    points: [
      'Led UX improvements across two-step verification flows, cutting friction without loosening security or compliance.',
      'Worked with Design, Engineering, Risk and Compliance to turn user pain points into changes that fit legacy system constraints.',
    ],
    stack: ['UX strategy', 'Funnel analysis', 'Stakeholder work'],
  },
  {
    company: 'Tetra Tech',
    role: 'Software Engineer and Business Analyst Intern',
    place: 'Pickering, ON',
    from: 'May 2025',
    to: 'Dec 2025',
    points: [
      'Built a full-stack Excel automation app in React and C#. Teams drop in their inputs and get client-ready deliverables back, which cut the task time by 90%.',
      'Pulled 10,000+ client feedback comments out of Autodesk Construction Cloud through its API and into a Power BI dashboard covering 20+ active projects.',
      'Built and documented a set of reusable React components in Storybook, saving two or more hours of onboarding per project.',
    ],
    stack: ['React', 'C#', 'ASP.NET', 'Storybook', 'Power BI'],
  },
  {
    company: 'InsightAI',
    role: 'Software Engineer Intern',
    place: 'Remote',
    from: 'Aug 2024',
    to: 'Dec 2024',
    points: [
      'Built a RAG application that updates client knowledge bases from conversation data, cutting manual update work by 70%.',
      "Used OpenAI's API to turn raw text of up to 500,000 characters into structured JSON, with pytest coverage across the API and file processing.",
    ],
    stack: ['Python', 'Django', 'OpenAI API', 'RAG', 'pytest'],
  },
]

export const about = {
  paragraphs: [
    "I'm in my fourth year of Honours Computer Science at McMaster, graduating in April 2028. Across five roles I've been the engineer, the product manager and the business analyst, so I'm comfortable owning a problem from the first user conversation to the shipped feature.",
    "Away from work I play pool, mostly in local tournaments. That's where Chalk and Runout came from. I kept seeing halls and organizers run everything on paper, so I started building for them.",
  ],
  facts: [
    { value: '3.9', label: 'GPA out of 4.0' },
    { value: '2x', label: "Dean's List" },
    { value: '5', label: 'roles since 2024' },
  ],
  toolkit: [
    {
      label: 'Every day',
      items: 'TypeScript, React, Next.js, Node.js, Python, C#, SQL, PostgreSQL',
    },
    {
      label: 'AI and agents',
      items: 'LangGraph, LangChain, RAG pipelines, Anthropic and OpenAI APIs',
    },
    {
      label: 'Also shipped with',
      items: 'Docker, Supabase, FastAPI, Django, Storybook, Power BI',
    },
  ],
}
