/* eslint-disable @next/next/no-img-element -- static export; images are pre-optimised WebP */
import { profile } from "@/data/profile";
import { asset } from "@/lib";
import ThemeToggle from "@/components/ThemeToggle";
import { ArrowUpRight, Section, Tag } from "@/components/ui";

const nav = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#client-work", label: "Client work" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const btnPrimary =
  "inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2.5 sm:px-5 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200";
const btnSecondary =
  "inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2.5 sm:px-5 text-sm font-medium text-zinc-800 transition hover:border-zinc-500 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-500";
const textLink =
  "inline-flex items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline dark:text-accent-soft";

function Logo() {
  return (
    <>
      <img src={asset(profile.logo.light)} alt="David Méa logo" width={36} height={36} className="h-9 w-9 dark:hidden" />
      <img src={asset(profile.logo.dark)} alt="David Méa logo" width={36} height={36} className="hidden h-9 w-9 dark:block" />
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/80 backdrop-blur-md dark:border-zinc-800/70 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="Back to top">
          <Logo />
          <span className="hidden text-sm font-semibold tracking-tight sm:inline">{profile.name}</span>
        </a>
        <nav className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="rounded-full px-3 py-1.5 text-sm text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="rounded-full px-3 py-1.5 text-sm text-zinc-600 md:hidden dark:text-zinc-400">
            Contact
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_70%_0%,rgba(59,108,246,0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_70%_0%,rgba(138,168,255,0.10),transparent_70%)]"
      />
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 md:grid-cols-[1.4fr_1fr] md:pb-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {profile.location}
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">{profile.name}</h1>
          <p className="mt-4 text-lg font-medium text-zinc-700 sm:text-xl dark:text-zinc-300">{profile.role}</p>
          <p className="mt-5 max-w-xl leading-relaxed text-zinc-600 dark:text-zinc-400">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
            <a href={asset(profile.resume)} className={btnPrimary} target="_blank" rel="noopener">
              Résumé
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" />
              </svg>
            </a>
            <a href={profile.social.github} className={btnSecondary} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight />
            </a>
            <a href={profile.social.linkedin} className={btnSecondary} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[280px] md:max-w-[340px]">
          <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 shadow-xl shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900">
            <img
              src={asset(profile.portrait)}
              alt={`Portrait of ${profile.name}`}
              width={517}
              height={760}
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <Section id="experience" kicker="01 / Experience" title="Where I've worked">
      <ol className="space-y-12">
        {profile.experience.map((job) => (
          <li key={job.company} className="grid gap-3 md:grid-cols-[180px_1fr] md:gap-10">
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-500 md:pt-1.5">
              {job.start} – {job.end}
            </div>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                {job.role}
                <span className="text-zinc-500 dark:text-zinc-400"> · {job.company}</span>
              </h3>
              <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">{job.location}</p>
              <ul className="mt-4 space-y-2.5">
                {job.highlights.map((h) => (
                  <li key={h} className="relative pl-5 leading-relaxed text-zinc-700 dark:text-zinc-300">
                    <span className="absolute left-0 top-[0.7em] h-1 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function ProjectsSection() {
  return (
    <Section id="projects" kicker="02 / Projects" title="Things I'm building">
      <div className="grid gap-5 md:grid-cols-2">
        {profile.projects.map((p) => (
          <article
            key={p.name}
            className="flex flex-col rounded-2xl border border-zinc-200 p-6 transition hover:border-zinc-300 sm:p-7 dark:border-zinc-800 dark:hover:border-zinc-700"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
              <span className="font-mono text-xs text-zinc-500">{p.period}</span>
            </div>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">{p.summary}</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {p.highlights.map((h) => (
                <li key={h} className="relative pl-4">
                  <span className="absolute left-0 top-[0.65em] h-1 w-1 rounded-full bg-accent dark:bg-accent-soft" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
            {p.links.length > 0 && (
              <div className="mt-auto flex flex-wrap gap-4 pt-6">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={textLink}>
                    {l.label} <ArrowUpRight />
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}

function ClientWorkSection() {
  return (
    <Section id="client-work" kicker="03 / Client work" title="Websites through Dav&Iv Design">
      <p className="-mt-6 mb-10 max-w-2xl text-zinc-600 dark:text-zinc-400">
        Alongside school and co-ops, I&apos;ve designed and shipped sites for clients and side projects since 2022.
      </p>
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {profile.clientWork.map((w) => (
          <a key={w.title} href={w.href} target="_blank" rel="noopener noreferrer" className="group block">
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <img
                src={asset(w.image)}
                alt={`Screenshot of the ${w.title} website`}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-semibold tracking-tight group-hover:text-accent dark:group-hover:text-accent-soft">{w.title}</h3>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  {w.client} · {w.completed}
                </p>
              </div>
              <span className="mt-1 shrink-0 text-zinc-400 transition group-hover:text-accent dark:group-hover:text-accent-soft">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{w.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {w.tools.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}

function SkillsSection() {
  return (
    <Section id="skills" kicker="04 / Skills" title="Tools I work with">
      <dl className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
        {[...profile.skills, { label: "Spoken languages", items: profile.languages }].map((g) => (
          <div key={g.label} className="grid gap-3 py-5 md:grid-cols-[220px_1fr] md:gap-10">
            <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{g.label}</dt>
            <dd className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-zinc-200 px-3 py-1 text-sm text-zinc-800 dark:border-zinc-800 dark:text-zinc-200"
                >
                  {s}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function EducationSection() {
  const e = profile.education;
  return (
    <Section id="education" kicker="05 / Education" title="Education & certifications">
      <div className="rounded-2xl border border-zinc-200 p-6 sm:p-8 dark:border-zinc-800">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xl font-semibold tracking-tight">{e.school}</h3>
          <span className="font-mono text-xs text-zinc-500">{e.period}</span>
        </div>
        <p className="mt-1 text-zinc-700 dark:text-zinc-300">
          {e.degree} · {e.location}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {e.details.map((d) => (
            <Tag key={d}>{d}</Tag>
          ))}
        </div>
        <p className="mt-5 text-sm text-zinc-600 dark:text-zinc-400">
          <span className="font-medium text-zinc-800 dark:text-zinc-200">Extracurricular: </span>
          {e.extracurricular[0]} ·{" "}
          <a href={profile.social.instagram} target="_blank" rel="noopener noreferrer" className={textLink}>
            {e.extracurricular[1]}
          </a>
        </p>
      </div>

      <h3 className="mb-5 mt-12 text-sm font-medium text-zinc-500 dark:text-zinc-400">Certifications</h3>
      <div className="grid gap-6 sm:grid-cols-3">
        {profile.certifications.map((c) => (
          <a key={c.name} href={asset(c.file)} target="_blank" rel="noopener" className="group block">
            <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
              <img
                src={asset(c.image)}
                alt={`${c.name} certificate`}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-3 text-sm font-medium group-hover:text-accent dark:group-hover:text-accent-soft">{c.name}</p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              {c.issuer}
              {c.year ? ` · ${c.year}` : ""}
            </p>
          </a>
        ))}
      </div>
    </Section>
  );
}

function ContactSection() {
  return (
    <Section id="contact" kicker="06 / Contact" title="Let's talk">
      <div className="flex flex-col items-start gap-6 rounded-2xl bg-zinc-900 p-8 text-white sm:p-12 dark:bg-zinc-900 dark:ring-1 dark:ring-zinc-800">
        <p className="max-w-xl text-lg leading-relaxed text-zinc-300">
          Open to software engineering co-op and internship opportunities. The best way to reach me is by email.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="break-all text-2xl font-semibold tracking-tight underline decoration-zinc-600 underline-offset-8 transition hover:decoration-white sm:text-3xl"
        >
          {profile.email}
        </a>
        <div className="flex flex-wrap gap-5 pt-2 text-sm text-zinc-400">
          <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
            GitHub <ArrowUpRight />
          </a>
          <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
            LinkedIn <ArrowUpRight />
          </a>
          <a href={asset(profile.resume)} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:text-white">
            Résumé (PDF) <ArrowUpRight />
          </a>
        </div>
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <ClientWorkSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <footer className="border-t border-zinc-200 py-8 dark:border-zinc-800">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 text-sm text-zinc-500 sm:px-8">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with Next.js & Tailwind CSS</span>
        </div>
      </footer>
    </>
  );
}
