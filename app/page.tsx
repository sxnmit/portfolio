import type { CSSProperties } from 'react'
import Image from 'next/image'
import { ExperienceTable } from '@/components/experience-table'
import { Logo } from '@/components/logo'
import { about, projects, site } from '@/lib/content'

const nav = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

const shell = 'mx-auto w-full max-w-6xl px-5 sm:px-8'

/** Position in the page-load sequence. See `.enter` in globals.css. */
const order = (i: number) => ({ '--i': i }) as CSSProperties

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-line bg-chalk/90 backdrop-blur">
        <div className={`${shell} flex h-14 items-center justify-between gap-6`}>
          <a href="#main" className="heading flex items-center gap-2.5 text-lg">
            <Logo />
            {site.name}
          </a>
          <nav aria-label="Sections" className="flex items-center gap-6 text-[0.95rem] font-medium">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hidden hover:text-felt md:block">
                {item.label}
              </a>
            ))}
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="button button-solid px-4 py-1">
              Resume
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section
          className={`${shell} grid gap-x-14 gap-y-10 py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-12`}
        >
          <div className="lg:pt-4">
            <h1 className="display enter text-[clamp(3.25rem,7.5vw,6rem)]" style={order(0)}>
              {site.name}
            </h1>
            <p className="heading enter mt-4 max-w-[22ch] text-2xl sm:text-3xl" style={order(1)}>
              {site.tagline}
            </p>
            <p className="enter mt-5 max-w-[46ch] text-lg text-slate" style={order(2)}>
              {site.intro}
            </p>

            <div className="enter mt-7" style={order(3)}>
              <p className="flex items-center gap-2 font-semibold">
                <span className="pulse h-2.5 w-2.5 rounded-full bg-one" aria-hidden="true" />
                {site.availability}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={site.resume} target="_blank" rel="noopener noreferrer" className="button button-solid">
                  View resume
                </a>
                <a href={`mailto:${site.email}`} className="button button-plain">
                  Email me
                </a>
              </div>
            </div>

            <dl className="enter mt-9 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6" style={order(4)}>
              {about.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse">
                  <dt className="text-[0.95rem] text-slate">{fact.label}</dt>
                  <dd className="display text-4xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div id="experience" className="enter" style={order(2)}>
            <h2 className="sr-only">Experience</h2>
            <ExperienceTable />
          </div>
        </section>

        <section id="projects" className="border-t border-line bg-paper">
          <div className={`${shell} py-14`}>
            <h2 className="heading text-3xl sm:text-4xl">Things I&apos;ve built</h2>
            <div className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <article key={p.slug} id={p.slug} className="reveal border-t-2 border-ink pt-4 sm:first:col-span-2">
                  <h3 className="heading text-2xl">{p.name}</h3>
                  <p className="mt-0.5 text-[0.95rem] text-slate">{p.what}</p>
                  <p className="mt-3 text-[0.98rem] leading-snug">{p.body}</p>
                  {p.stack.length > 0 && (
                    <p className="mt-2 text-[0.9rem] text-slate">{p.stack.join(', ')}</p>
                  )}
                  {(p.live || p.code) && (
                    <p className="mt-3 flex gap-5 text-[0.95rem] font-semibold">
                      {p.live && (
                        <a className="link" href={p.live} target="_blank" rel="noopener noreferrer">
                          Live app
                          <span className="sr-only"> for {p.name}</span>
                        </a>
                      )}
                      {p.code && (
                        <a className="link" href={p.code} target="_blank" rel="noopener noreferrer">
                          Code
                          <span className="sr-only"> for {p.name}</span>
                        </a>
                      )}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="border-t border-line">
          <div
            className={`${shell} grid gap-x-12 gap-y-8 py-14 md:grid-cols-[11rem_minmax(0,1fr)] lg:grid-cols-[11rem_minmax(0,6fr)_minmax(0,5fr)]`}
          >
            <Image
              src="/my-hero-image.jpg"
              alt="Sunny Singh, smiling, in a dark blazer"
              width={900}
              height={1200}
              sizes="176px"
              className="reveal aspect-[4/5] w-44 rounded-2xl object-cover object-[50%_30%]"
            />
            <div className="reveal">
              <h2 className="heading text-3xl sm:text-4xl">About me</h2>
              <div className="mt-4 max-w-[58ch] space-y-3">
                {about.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </div>
            <div className="reveal md:col-start-2 lg:col-start-3">
              <h3 className="heading text-xl">What I work with</h3>
              <dl className="mt-3">
                {about.toolkit.map((group) => (
                  <div key={group.label} className="border-t border-line py-2.5">
                    <dt className="text-[0.95rem] font-semibold">{group.label}</dt>
                    <dd className="text-[0.95rem] text-slate">{group.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="contact" className="on-felt bg-felt text-white">
          <div className={`${shell} grid gap-8 py-14 md:grid-cols-2 md:items-end`}>
            <div>
              <h2 className="display text-[clamp(2.25rem,5vw,3.75rem)]">
                Hiring for next summer? Let&apos;s talk.
              </h2>
              <p className="mt-4 max-w-md text-white/85">
                {site.availability}. Email is the fastest way to reach me.
              </p>
            </div>
            <div className="md:justify-self-end md:text-right">
              <a
                href={`mailto:${site.email}`}
                className="heading inline-block break-all text-2xl underline decoration-one decoration-[3px] underline-offset-8 hover:decoration-white sm:text-3xl"
              >
                {site.email}
              </a>
              <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2 font-semibold md:justify-end">
                <li>
                  <a className="underline underline-offset-4 hover:decoration-one" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a className="underline underline-offset-4 hover:decoration-one" href={site.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a className="underline underline-offset-4 hover:decoration-one" href={site.resume} target="_blank" rel="noopener noreferrer">
                    Resume
                  </a>
                </li>
              </ul>
              <p className="mt-6 text-[0.9rem] text-white/70">
                © {new Date().getFullYear()} {site.name}, {site.location}
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
