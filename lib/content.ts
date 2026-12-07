// Everything the site says lives in this file. Edit here, not in the components.

export const site = {
  name: 'Sanmit Singh',
  url: 'https://sanmitsingh.com',
  title: 'Sanmit Singh, software engineer',
  description:
    'Computer science student at McMaster who has interned at Scotiabank as an engineer and a product manager, and builds software for pool halls and tournaments on the side.',
  tagline: 'Software engineer, studying computer science at McMaster.',
  intro:
    "I've interned at Scotiabank as both an engineer and a product manager, and at Tetra Tech and InsightAI before that. On my own time I build tools for the pool scene I play in.",
  availability: 'Open to 4-month co-ops starting May 2027',
  email: 'sings246@mcmaster.ca',
  location: 'Toronto, ON',
  linkedin: 'https://linkedin.com/in/sanmit-singh',
  github: 'https://github.com/sxnmit',
  resume: '/resume.pdf',
}

export type Project = {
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
    slug: 'runout',
    name: 'Runout',
    what: 'Tournament software for pool',
    year: '2026',
    body: "Built after watching a friend run a tournament off paper and a group chat. Two organizers have run events on it, with more than $500 in prizes.",
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase'],
    live: 'https://runout-mocha.vercel.app',
  },
  {
    slug: 'chalk',
    name: 'Chalk',
    what: 'Pool hall management SaaS',
    year: '2026',
    body: "A multi-tenant app for running a pool hall: live table timers, automatic revenue and an owner dashboard. In front of a pilot customer within a week.",
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
    live: 'https://chalk-psi.vercel.app',
    code: 'https://github.com/sxnmit/chalk',
  },
  {
    slug: 'the-vault',
    name: 'The Vault',
    what: 'A resume you walk through',
    year: '2026',
    body: "A 3D world of five puzzle rooms. Each solved puzzle unlocks a chapter of my resume. Every asset is generated in code.",
    stack: ['React Three Fiber', 'Rapier', 'Zustand', 'TypeScript'],
    live: 'https://escape-room-portfolio.vercel.app',
    code: 'https://github.com/sxnmit/escape-room-portfolio',
  },
  {
    slug: 'nexus',
    name: 'Nexus',
    what: 'An assistant that grades itself',
    year: '2026',
    body: "A Telegram assistant for my Todoist tasks. Every night it reviews its own replies and revises its logic.",
    stack: ['Python', 'LangGraph', 'FastAPI', 'Todoist API'],
    code: 'https://github.com/sxnmit/nexus',
  },
  {
    slug: 'signal',
    name: 'Signal',
    what: 'A daily news digest by email',
    year: '2026',
    body: "A background agent that pulls from NewsAPI, RSS and Claude web search, then emails a categorized digest.",
    stack: ['Python', 'Claude API', 'NewsAPI', 'RSS'],
    code: 'https://github.com/sxnmit/signal',
  },
  {
    slug: 'macify',
    name: 'Macify',
    what: 'Shortcuts for McMaster sites',
    year: '2026',
    body: "A Chrome extension that adds shortcuts and in-page guidance to McMaster's older student systems.",
    stack: ['Chrome extension', 'JavaScript', 'CSS'],
    code: 'https://github.com/sxnmit/macify',
  },
]

export type Role = {
  /** Pool ball number on the table. Also decides the ball colour. */
  ball: 1 | 2 | 3 | 4 | 5
  /** Short label for the tab under the table. */
  short: string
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
    ball: 1,
    short: 'Scotiabank (SWE)',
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
    ball: 2,
    short: 'MES',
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
    ball: 3,
    short: 'Scotiabank (PM)',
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
    ball: 4,
    short: 'Tetra Tech',
    company: 'Tetra Tech',
    role: 'Software Engineer and Business Analyst Intern',
    place: 'Pickering, ON',
    from: 'May 2025',
    to: 'Dec 2025',
    points: [
      'Built a full-stack Excel automation app in React and C#. Teams drop in their inputs and get client-ready deliverables back, which cut the task time by 90%.',
      'Pulled 10,000+ client feedback comments out of Autodesk Construction Cloud through its API and into a Power BI dashboard covering 20+ active projects.',
    ],
    stack: ['React', 'C#', 'ASP.NET', 'Storybook', 'Power BI'],
  },
  {
    ball: 5,
    short: 'InsightAI',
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
    "Away from work I play pool, mostly in local tournaments. That's where Chalk and Runout came from.",
  ],
  facts: [
    { value: '3.9', label: 'GPA out of 4.0' },
    { value: '2x', label: "Dean's List" },
    { value: '2028', label: 'graduating in April' },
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
