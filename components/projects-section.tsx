'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  Gamepad2,
  Bot,
  LayoutDashboard,
  Newspaper,
  Chrome,
  Trophy,
  Ticket,
  Radio,
} from 'lucide-react'

const accents = {
  purple: {
    text: 'text-primary',
    border: 'border-primary/30',
    glow: 'hover:glow-purple',
    tile: 'from-primary/30 to-primary/5 text-primary',
    rule: 'from-primary via-primary/40 to-transparent',
  },
  cyan: {
    text: 'text-accent',
    border: 'border-accent/30',
    glow: 'hover:glow-cyan',
    tile: 'from-accent/30 to-accent/5 text-accent',
    rule: 'from-accent via-accent/40 to-transparent',
  },
  blue: {
    text: 'text-secondary',
    border: 'border-secondary/30',
    glow: 'hover:glow-blue',
    tile: 'from-secondary/30 to-secondary/5 text-secondary',
    rule: 'from-secondary via-secondary/40 to-transparent',
  },
} as const

type Project = {
  title: string
  subtitle: string
  period: string
  summary: string
  technologies: string[]
  icon: LucideIcon
  accent: keyof typeof accents
  githubUrl: string | null
  liveUrl: string | null
}

const runout: Project = {
  title: 'Runout',
  subtitle: 'Live Pool Tournament Runner',
  period: 'Nov 2026 – Present',
  summary:
    'Runs a pool tournament from the director’s phone: lives set from each player’s Fargo rating, a seeded random draw every round that can’t be re-rolled, automatic table calls and payouts. Players follow along on their phones while a big-screen board plays the draw on the bar TV.',
  technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Playwright'],
  icon: Trophy,
  accent: 'cyan',
  githubUrl: 'https://github.com/sxnmit/runout',
  liveUrl: null,
}

const runoutPhotos = {
  board: {
    src: '/runout/board.jpg',
    alt: 'Runout’s big-screen board on a bar TV showing the tournament final and winner',
    caption: 'The big-screen board on the bar TV, calling the final',
  },
  finalists: {
    src: '/runout/finalists.jpg',
    alt: 'The two finalists of the tournament holding the 1 and 2 balls beside a pool table',
    caption: 'First and second place on the night',
  },
}

const vault: Project = {
  title: 'The Vault',
  subtitle: 'Walkable 3D Interactive Resume',
  period: 'Sept 2026 – Present',
  summary:
    'A walkable 3D world where five sealed chambers each hold a puzzle, and each solved puzzle unseals one chapter of my resume. The character, rooms, signage and sound effects are all generated in code — no downloaded assets.',
  technologies: ['React Three Fiber', 'Rapier', 'Zustand', 'TypeScript', 'WebGL'],
  icon: Gamepad2,
  accent: 'purple',
  githubUrl: 'https://github.com/sxnmit/escape-room-portfolio',
  liveUrl: 'https://escape-room-portfolio.vercel.app',
}

const nexus: Project = {
  title: 'Nexus',
  subtitle: 'Self-Improving Agentic Assistant',
  period: 'Sept 2026 – Present',
  summary:
    'An autonomous Telegram assistant that manages Todoist tasks, then grades its own replies every night and rewrites its own logic when it gets something wrong. Built on a LangGraph agent loop behind a FastAPI backend.',
  technologies: ['Python', 'LangGraph', 'FastAPI', 'Todoist API', 'Agentic AI'],
  icon: Bot,
  accent: 'cyan',
  githubUrl: 'https://github.com/sxnmit/nexus',
  liveUrl: null,
}

const chalk: Project = {
  title: 'Chalk',
  subtitle: 'Pool Hall Management SaaS',
  period: 'Apr 2026 – Present',
  summary:
    'A multi-tenant B2B SaaS built from scratch — live table-session timers, automatic revenue calculation, and an owner dashboard with peak-hour and rate-tier breakdowns. Shipped to a real pilot customer in under a week.',
  technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Multi-Tenant'],
  icon: LayoutDashboard,
  accent: 'blue',
  githubUrl: 'https://github.com/sxnmit/chalk',
  liveUrl: 'https://chalk-psi.vercel.app',
}

const mes: Project = {
  title: 'MES Ticketing',
  subtitle: 'Event Ticketing Platform · McMaster Engineering Society',
  period: 'Sep 2026 – Present',
  summary:
    'A full-stack ticketing platform powering registration and ticket sales for McMaster Engineering Society events, including the Iron Ring Ceremony. Built with a team of student developers in an Agile workflow.',
  technologies: ['TypeScript', 'React.js', 'Node.js', 'PostgreSQL', 'REST APIs'],
  icon: Ticket,
  accent: 'purple',
  githubUrl: null,
  liveUrl: null,
}

const signal: Project = {
  title: 'Signal',
  subtitle: 'Daily News Automation',
  period: 'Mar 2026',
  summary:
    'A background Python agent that pulls from NewsAPI, RSS feeds and the Claude API’s web search, then emails a categorized digest on a configurable schedule.',
  technologies: ['Python', 'Claude API', 'NewsAPI', 'RSS'],
  icon: Newspaper,
  accent: 'purple',
  githubUrl: 'https://github.com/sxnmit/signal',
  liveUrl: null,
}

const macify: Project = {
  title: 'Macify',
  subtitle: 'McMaster Navigation Extension',
  period: 'Jan 2026',
  summary:
    'A context-aware Chrome extension delivering cross-site shortcuts and in-page guidance across McMaster’s legacy Mosaic and OSCARplus systems.',
  technologies: ['Chrome Extension', 'JavaScript', 'CSS'],
  icon: Chrome,
  accent: 'purple',
  githubUrl: 'https://github.com/sxnmit/macify',
  liveUrl: null,
}

function TechBadges({ technologies }: { technologies: string[] }) {
  return (
    <>
      {technologies.map((tech) => (
        <Badge key={tech} variant="outline" className="glass border-primary/20 text-xs font-normal">
          {tech}
        </Badge>
      ))}
    </>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.githubUrl) return null
  return (
    <>
      {project.liveUrl && (
        <Button size="sm" className="glow-purple" asChild>
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4 mr-2" />
            Live Demo
          </a>
        </Button>
      )}
      {project.githubUrl && (
        <Button variant="outline" size="sm" className="glass" asChild>
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <Github className="w-4 h-4 mr-2" />
            Code
          </a>
        </Button>
      )}
    </>
  )
}

function LiveBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
      <Radio className="w-3.5 h-3.5" />
      {children}
    </span>
  )
}

function Photo({
  photo,
  className,
  figureClassName = '',
  sizes,
  position = 'object-center',
}: {
  photo: { src: string; alt: string; caption: string }
  className: string
  figureClassName?: string
  sizes: string
  position?: string
}) {
  return (
    <figure className={`flex flex-col ${figureClassName}`}>
      <div className={`relative overflow-hidden rounded-xl border border-white/10 ${className}`}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className={`object-cover ${position}`} />
      </div>
      <figcaption className="mt-2 text-xs text-muted-foreground">{photo.caption}</figcaption>
    </figure>
  )
}

function Reveal({
  index = 0,
  className,
  children,
}: {
  index?: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function FeaturedCard({ project, photo }: { project: Project; photo?: React.ReactNode }) {
  const a = accents[project.accent]
  const Icon = project.icon
  return (
    <Card
      className={`glass h-full flex flex-col p-7 border ${a.border} ${a.glow} transition-all duration-300 hover:-translate-y-1`}
    >
      {photo ? (
        <div className="mb-6">{photo}</div>
      ) : (
        <div className={`h-px w-full bg-gradient-to-r ${a.rule} mb-6`} />
      )}

      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${a.tile} flex items-center justify-center mb-5`}
      >
        <Icon className="w-6 h-6" />
      </div>

      <h3 className="text-2xl font-bold leading-tight">{project.title}</h3>
      <p className={`${a.text} text-sm font-medium mt-1`}>{project.subtitle}</p>
      <p className="text-xs text-muted-foreground mt-2">{project.period}</p>

      <p className="text-muted-foreground leading-relaxed mt-5 text-pretty">{project.summary}</p>

      <div className="flex flex-wrap gap-2 mt-6">
        <TechBadges technologies={project.technologies} />
      </div>

      <div className="flex flex-wrap gap-3 mt-auto pt-7 empty:hidden">
        <ProjectLinks project={project} />
      </div>
    </Card>
  )
}

function CompactCard({ project }: { project: Project }) {
  const Icon = project.icon
  const href = project.liveUrl ?? project.githubUrl
  const card = (
    <Card className="glass h-full p-6 border-primary/15 hover:border-primary/40 transition-all duration-300 hover:-translate-y-0.5">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-muted/40 flex items-center justify-center shrink-0 text-muted-foreground group-hover:text-primary transition-colors">
          <Icon className="w-5 h-5" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold">{project.title}</h3>
            <span className="text-xs text-muted-foreground">{project.period}</span>
            {href && (
              <ArrowUpRight className="w-4 h-4 ml-auto text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            )}
          </div>
          <p className="text-primary/80 text-sm mt-0.5">{project.subtitle}</p>
          <p className="text-sm text-muted-foreground leading-relaxed mt-3 text-pretty">
            {project.summary}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            <TechBadges technologies={project.technologies} />
          </div>
        </div>
      </div>
    </Card>
  )
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group block h-full">
      {card}
    </a>
  ) : (
    <div className="group h-full">{card}</div>
  )
}

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="flex items-center gap-4 mb-6"
    >
      <span className="text-sm uppercase tracking-widest text-muted-foreground">{children}</span>
      <div className="h-px flex-1 bg-border/60" />
    </motion.div>
  )
}

/** A: Runout as a full-width case study above the usual grid. */
function SpotlightLayout() {
  const a = accents[runout.accent]
  return (
    <>
      <Reveal className="max-w-6xl mx-auto mb-6">
        <Card className={`glass p-7 md:p-9 border ${a.border} ${a.glow} transition-all duration-300`}>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <LiveBadge>Used live at a real tournament</LiveBadge>
              <h3 className="text-3xl md:text-4xl font-bold leading-tight mt-5">{runout.title}</h3>
              <p className={`${a.text} font-medium mt-1`}>{runout.subtitle}</p>
              <p className="text-xs text-muted-foreground mt-2">{runout.period}</p>
              <p className="text-muted-foreground leading-relaxed mt-5 text-pretty">
                {runout.summary}
              </p>
              <div className="flex flex-wrap gap-2 mt-6">
                <TechBadges technologies={runout.technologies} />
              </div>
              <div className="flex flex-wrap gap-3 mt-7">
                <ProjectLinks project={runout} />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-5">
              <Photo
                photo={runoutPhotos.board}
                figureClassName="sm:col-span-3"
                className="aspect-[1400/1064]"
                sizes="(min-width: 1024px) 340px, (min-width: 640px) 60vw, 90vw"
              />
              <Photo
                photo={runoutPhotos.finalists}
                figureClassName="sm:col-span-2"
                className="aspect-[4/3] sm:aspect-auto sm:flex-1"
                sizes="(min-width: 1024px) 230px, (min-width: 640px) 40vw, 90vw"
                position="object-top"
              />
            </div>
          </div>
        </Card>
      </Reveal>

      <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[vault, nexus, chalk].map((project, index) => (
          <Reveal key={project.title} index={index} className="h-full">
            <FeaturedCard project={project} />
          </Reveal>
        ))}
      </div>

      <div className="max-w-6xl mx-auto mt-16">
        <GroupLabel>Also built</GroupLabel>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[mes, signal, macify].map((project, index) => (
            <Reveal key={project.title} index={index} className="h-full">
              <CompactCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </>
  )
}

/** B: one even grid; Runout is a double-width card with a single photo. */
function BentoLayout() {
  const a = accents[runout.accent]
  const Icon = runout.icon
  return (
    <>
      <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Reveal className="h-full md:col-span-2">
          <Card
            className={`glass h-full p-7 border ${a.border} ${a.glow} transition-all duration-300 hover:-translate-y-1`}
          >
            <div className="grid h-full gap-7 sm:grid-cols-2">
              <div className="flex flex-col">
                <div className={`h-px w-full bg-gradient-to-r ${a.rule} mb-6`} />
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${a.tile} flex items-center justify-center mb-5`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold leading-tight">{runout.title}</h3>
                <p className={`${a.text} text-sm font-medium mt-1`}>{runout.subtitle}</p>
                <p className="text-xs text-muted-foreground mt-2">{runout.period}</p>
                <p className="text-muted-foreground leading-relaxed mt-5 text-pretty">
                  {runout.summary}
                </p>
                <div className="flex flex-wrap gap-2 mt-6">
                  <TechBadges technologies={runout.technologies} />
                </div>
                <div className="flex flex-wrap gap-3 mt-auto pt-7">
                  <ProjectLinks project={runout} />
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <Photo
                  photo={runoutPhotos.board}
                  className="aspect-[1400/1064]"
                  sizes="(min-width: 1024px) 340px, 90vw"
                />
                <Photo
                  photo={runoutPhotos.finalists}
                  figureClassName="flex-1"
                  className="aspect-[4/3] sm:aspect-auto sm:flex-1 sm:min-h-40"
                  sizes="(min-width: 1024px) 340px, 90vw"
                  position="object-top"
                />
              </div>
            </div>
          </Card>
        </Reveal>
        {[vault, nexus, chalk, mes].map((project, index) => (
          <Reveal key={project.title} index={index + 1} className="h-full">
            <FeaturedCard project={project} />
          </Reveal>
        ))}
      </div>

      <div className="max-w-6xl mx-auto mt-16">
        <GroupLabel>Also built</GroupLabel>
        <div className="grid gap-4 md:grid-cols-2">
          {[signal, macify].map((project, index) => (
            <Reveal key={project.title} index={index} className="h-full">
              <CompactCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </>
  )
}

/** C: split by who uses it — shipped to real people vs. built to explore. */
function GroupedLayout() {
  return (
    <>
      <div className="max-w-6xl mx-auto">
        <GroupLabel>In real hands</GroupLabel>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="h-full">
            <FeaturedCard
              project={runout}
              photo={
                <Photo
                  photo={runoutPhotos.board}
                  className="aspect-[1400/1064]"
                  sizes="(min-width: 1024px) 330px, 90vw"
                />
              }
            />
          </Reveal>
          <Reveal index={1} className="h-full">
            <FeaturedCard project={chalk} />
          </Reveal>
          <Reveal index={2} className="h-full">
            <FeaturedCard project={mes} />
          </Reveal>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-16">
        <GroupLabel>Experiments</GroupLabel>
        <div className="grid gap-6 md:grid-cols-2">
          {[vault, nexus].map((project, index) => (
            <Reveal key={project.title} index={index} className="h-full">
              <FeaturedCard project={project} />
            </Reveal>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2 mt-6">
          {[signal, macify].map((project, index) => (
            <Reveal key={project.title} index={index} className="h-full">
              <CompactCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </>
  )
}

export function ProjectsSection({ variant = 'a' }: { variant?: 'a' | 'b' | 'c' }) {
  return (
    <section id="projects" className="py-24 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            Building innovative solutions with modern technologies
          </p>
        </motion.div>

        {variant === 'b' ? <BentoLayout /> : variant === 'c' ? <GroupedLayout /> : <SpotlightLayout />}
      </div>
    </section>
  )
}
