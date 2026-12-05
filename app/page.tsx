import Image from 'next/image'
import { Ball } from '@/components/ball'
import { PoolTable } from '@/components/pool-table'
import { about, projects, roles, site } from '@/lib/content'

const nav = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

const shell = 'mx-auto w-full max-w-6xl px-5 sm:px-8'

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
        <div className={`${shell} flex h-16 items-center justify-between gap-6`}>
          <a href="#main" className="heading text-xl">
            {site.name}
          </a>
          <nav aria-label="Sections" className="flex items-center gap-6 text-[0.95rem] font-medium">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hidden hover:text-felt md:block">
                {item.label}
              </a>
            ))}
            <a href={site.resume} className="button button-solid px-4 py-1.5">
              Resume
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className={`${shell} pb-20 pt-10 sm:pt-14`}>
          <h1 className="display max-w-[19ch] text-[clamp(2.75rem,8vw,6.25rem)]">{site.headline}</h1>

          <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,34rem)_1fr] md:items-end">
            <p className="text-xl leading-relaxed text-slate">{site.intro}</p>
            <div className="md:justify-self-end md:text-right">
              <p className="flex items-center gap-2 font-semibold md:justify-end">
                <span className="h-2.5 w-2.5 rounded-full bg-one" aria-hidden="true" />
                {site.availability}
              </p>
              <div className="mt-4 flex flex-wrap gap-3 md:justify-end">
                <a href={site.resume} className="button button-solid">
                  Download resume
                </a>
                <a href={`mailto:${site.email}`} className="button button-plain">
                  Email me
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <PoolTable />
          </div>
        </section>

        <section id="projects" className="border-t border-line">
          <div className={`${shell} py-20`}>
            <h2 className="heading text-4xl sm:text-5xl">Things I&apos;ve built</h2>
            <p className="mt-3 max-w-xl text-slate">
              Two of these exist because I play pool. The rest scratched other itches.
            </p>

            <div className="mt-12">
              {projects.map((p) => (
                <article
                  key={p.slug}
                  id={p.slug}
                  className="grid gap-x-10 gap-y-4 border-t border-line py-9 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <Ball number={p.ball} size={34} />
                      <h3 className="heading text-3xl sm:text-4xl">{p.name}</h3>
                    </div>
                    <p className="mt-2 text-slate">
                      {p.what}, {p.year}
                    </p>
                  </div>
                  <div>
                    <p className="max-w-[62ch]">{p.body}</p>
                    {p.stack.length > 0 && (
                      <p className="mt-3 text-[0.95rem] text-slate">{p.stack.join(', ')}</p>
                    )}
                    {(p.live || p.code) && (
                      <p className="mt-4 flex gap-6 font-semibold">
                        {p.live && (
                          <a className="link" href={p.live} target="_blank" rel="noopener noreferrer">
                            Open the live app
                            <span className="sr-only"> for {p.name}</span>
                          </a>
                        )}
                        {p.code && (
                          <a className="link" href={p.code} target="_blank" rel="noopener noreferrer">
                            Read the code
                            <span className="sr-only"> for {p.name}</span>
                          </a>
                        )}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="border-t border-line bg-paper">
          <div className={`${shell} py-20`}>
            <h2 className="heading text-4xl sm:text-5xl">Where I&apos;ve worked</h2>

            <ol className="mt-12">
              {roles.map((r) => (
                <li
                  key={`${r.company}-${r.from}`}
                  className="grid gap-x-10 gap-y-3 border-t border-line py-9 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]"
                >
                  <p className="font-semibold tabular-nums text-slate">
                    {r.from} to {r.to}
                    <span className="block font-normal">{r.place}</span>
                  </p>
                  <div>
                    <h3 className="heading text-2xl sm:text-3xl">{r.company}</h3>
                    <p className="mt-1 font-semibold">{r.role}</p>
                    <ul className="mt-4 max-w-[68ch] list-disc space-y-2 pl-5 marker:text-felt">
                      {r.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <p className="mt-4 text-[0.95rem] text-slate">{r.stack.join(', ')}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" className="border-t border-line">
          <div className={`${shell} grid gap-12 py-20 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]`}>
            <Image
              src="/my-hero-image.jpg"
              alt="Sanmit Singh, smiling, in a dark blazer"
              width={900}
              height={1200}
              sizes="(max-width: 768px) 100vw, 380px"
              className="aspect-[4/5] w-full max-w-sm rounded-2xl object-cover object-[50%_35%]"
            />
            <div>
              <h2 className="heading text-4xl sm:text-5xl">About me</h2>
              <div className="mt-6 max-w-[62ch] space-y-4 text-lg">
                {about.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>

              <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col-reverse">
                    <dt className="text-slate">{fact.label}</dt>
                    <dd className="display text-5xl">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="heading mt-12 text-2xl">What I work with</h3>
              <dl className="mt-4 max-w-[68ch]">
                {about.toolkit.map((group) => (
                  <div
                    key={group.label}
                    className="grid gap-x-6 border-t border-line py-3 sm:grid-cols-[10rem_1fr]"
                  >
                    <dt className="font-semibold">{group.label}</dt>
                    <dd className="text-slate">{group.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="contact" className="on-felt bg-felt text-white">
          <div className={`${shell} py-24`}>
            <h2 className="display max-w-[16ch] text-[clamp(2.5rem,7vw,5.5rem)]">
              Hiring for next summer? Let&apos;s talk.
            </h2>
            <p className="mt-6 max-w-xl text-lg text-white/85">
              {site.availability}. Email is the fastest way to reach me. I&apos;m based in{' '}
              {site.location.replace(', ON', '')}.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="heading mt-8 inline-block break-all text-2xl underline decoration-one decoration-[3px] underline-offset-8 hover:decoration-white sm:text-4xl"
            >
              {site.email}
            </a>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-semibold">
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
                <a className="underline underline-offset-4 hover:decoration-one" href={site.resume}>
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="bg-felt-deep text-white/80">
        <div className={`${shell} flex flex-wrap justify-between gap-3 py-6 text-[0.95rem]`}>
          <p>© {new Date().getFullYear()} Sanmit Singh</p>
          <p>
            <a className="underline underline-offset-4" href="#main">
              Back to the table
            </a>
          </p>
        </div>
      </footer>
    </>
  )
}
