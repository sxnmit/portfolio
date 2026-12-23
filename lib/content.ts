// Everything the site says lives in this file. Edit here, not in the components.

export const site = {
  name: 'Sunny Singh',
  url: 'https://sanmitsingh.com',
  title: 'Sunny Singh, AI engineer',
  description:
    'AI engineer who has also worked as a product manager and a business analyst. Joining Presto as an AI engineering intern in January 2027, after internships at Scotiabank, Tetra Tech and InsightAI. Honours Computer Science at McMaster, graduating 2028.',
  tagline: 'AI Engineer. Product Manager. Business Analyst.',
  intro:
    "As an engineer, I built agentic AI systems at Scotiabank, and in January I'm joining Presto to work on voice AI. As a PM, I reworked Scotiabank's two-step verification flows. As a BA, I gathered requirements from project managers and stakeholders at Tetra Tech and turned business needs into technical deliverables.",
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
    what: 'One app for pool halls and players',
    year: '2026',
    body: "Still being built. Venues get tournaments, leagues, rankings, a POS, memberships and staff tools in one place. Players get a way to find a game, manage memberships and practice with drills, with computer vision stroke analysis later. The tournament side is already live and has run local events with $1000+ in prizes.",
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Expo', 'Turborepo'],
    live: 'https://runout-mocha.vercel.app',
    code: 'https://github.com/sxnmit/runout',
  },
  {
    slug: 'nexus',
    name: 'Nexus',
    what: 'An agent that grades itself',
    year: '2026',
    body: "A Telegram assistant that manages my Todoist tasks through a LangGraph agent on the Claude API. A nightly LLM judge grades its replies, and a weekly reviewer proposes fixes for me to approve.",
    stack: ['Python', 'LangGraph', 'Claude API', 'SQLite', 'Docker'],
    code: 'https://github.com/sxnmit/nexus',
  },
  {
    slug: 'chalk',
    name: 'Chalk',
    what: 'Pool hall management SaaS',
    year: '2026',
    body: "A multi-tenant app for running a pool hall: live table timers, automatic revenue and an owner dashboard with peak-hour breakdowns. Built tablet-first for use on the floor.",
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
  ball: 1 | 2 | 3 | 4 | 5 | 6
  /** Short label for the tab under the table. */
  short: string
  company: string
  role: string
  /** Left out for a role that hasn't started, where it isn't settled yet. */
  place?: string
  from: string
  /** Left out for a role that hasn't started. The panel then reads "Starting <from>". */
  to?: string
  points: string[]
  stack: string[]
}

export const roles: Role[] = [
  {
    ball: 1,
    short: 'Presto',
    company: 'Presto',
    role: 'AI Engineering Intern',
    from: 'Jan 2027',
    points: [
      'Joining the team building the voice AI that takes real-time drive-thru orders for major restaurant brands.',
    ],
    stack: [],
  },
  {
    ball: 2,
    short: 'Scotiabank (AI)',
    company: 'Scotiabank',
    role: 'AI Engineer Intern, Global Wealth Engineering',
    place: 'Toronto, ON',
    from: 'May 2026',
    to: 'Dec 2026',
    points: [
      'Led a six-person intern team building a generative AI tool on Azure AI Foundry and LangGraph: agentic workflows and a RAG pipeline that automate architecture work for internal engineering teams.',
      "Built the redesigned client onboarding for Scotia iTrade, an investing platform with millions of users, as the only intern on the initiative. It's estimated to speed up sign-up by 50%.",
    ],
    stack: ['Python', 'TypeScript', 'React', 'FastAPI', 'LangGraph', 'Azure OpenAI', 'pgvector', 'Docker'],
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
      'Led UX improvements across two-step verification flows, using funnel analysis to cut friction without loosening security or compliance.',
      'Worked with Design, Engineering, Risk and Compliance to turn user pain points into changes that fit legacy system constraints.',
    ],
    stack: ['UX strategy', 'Funnel analysis', 'Data analytics', 'Stakeholder communication'],
  },
  {
    ball: 4,
    short: 'MES',
    company: 'McMaster Engineering Society',
    role: 'Software Developer',
    place: 'Hamilton, ON',
    from: 'Sep 2026',
    to: 'Now',
    points: [
      "Building the society's event ticketing platform, which handles registration and ticket sales for events including the Iron Ring Ceremony.",
      'Shipping features end to end on an Agile student dev team, from REST API design through frontend and database changes.',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
  },
  {
    ball: 5,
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
    ball: 6,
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
    "I'm in my fourth year of Honours Computer Science at McMaster, graduating in April 2028. Across five roles I've been the engineer, the product manager and the business analyst. That means I can take a problem from the first stakeholder conversation, through the requirements, to the shipped feature.",
    "Away from work I play pool, mostly in local tournaments. That's where Chalk and Runout came from.",
  ],
  facts: [
    { value: '3.9', label: 'GPA out of 4.0' },
    { value: '2x', label: "Dean's List" },
    { value: '2028', label: 'graduating in April' },
  ],
  toolkit: [
    {
      label: 'AI and agents',
      items: 'LangGraph, LangChain, RAG pipelines, LLM evaluation, pgvector, Azure OpenAI, Anthropic and OpenAI APIs',
    },
    {
      label: 'Engineering',
      items: 'Python, TypeScript, React, Next.js, Node.js, FastAPI, C#, SQL, PostgreSQL, Docker, CI/CD',
    },
    {
      label: 'Product and analysis',
      items: 'Funnel analysis, requirements, Jira sprint planning, stakeholder communication, Power BI',
    },
  ],
}
