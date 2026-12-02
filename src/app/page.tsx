import { profile } from "@/data/profile";
import { caseStudies, type CaseStudy } from "@/data/work";
import { asset } from "@/lib";
import Chrome from "@/components/Chrome";
import Motion from "@/components/Motion";
import { IconArrow, IconDown, IconGitHub, IconInstagram, IconLinkedIn, IconMail, IconPlay } from "@/components/icons";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Section label, e.g. "■ 02 :: Selected work" */
function Kick({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="kick rv" aria-hidden="true">
      <i />
      <b>{n}</b> <span className="sep">::</span> {children}
    </p>
  );
}

/** Big editorial heading; each line slides up when it enters the viewport. */
function Disp({ id, lines, as: Tag = "h2" }: { id?: string; lines: React.ReactNode[]; as?: "h2" | "p" }) {
  return (
    <Tag id={id} className="disp">
      {lines.map((l, i) => (
        <span className="ln" key={i}>
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

function SocialButtons({ size = "" }: { size?: string }) {
  return (
    <>
      <a className={`btn ${size}`} href={profile.social.github} {...ext}>
        <IconGitHub /> GitHub <span className="sr-only">(opens in a new tab)</span>
      </a>
      <a className={`btn ${size}`} href={profile.social.linkedin} {...ext}>
        <IconLinkedIn /> LinkedIn <span className="sr-only">(opens in a new tab)</span>
      </a>
    </>
  );
}

const ResumeButton = ({ className = "btn primary" }: { className?: string }) => (
  <a className={className} href={asset(profile.resume)} download="David_Mea_Andjou_Resume.pdf">
    <IconDown /> Download résumé
  </a>
);

/* ------------------------------------------------------------------ hero */
function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-name">
      <h1 id="hero-name" className="hero-name">
        <span className="sr-only">{profile.name}, {profile.role}</span>
        <span aria-hidden="true">
          <span className="ln n1">David</span>
          <span className="ln n2">Méa Andjou</span>
        </span>
      </h1>

      <span className="hero-tag l" aria-hidden="true">
        [ SWE <span className="sep">@</span> Carleton ]
      </span>
      <span className="hero-tag r" aria-hidden="true">
        [ Co-op <span className="sep">@</span> 8x8 ]
      </span>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="hero-photo"
        src={asset(profile.hero.large)}
        srcSet={`${asset(profile.hero.small)} 720w, ${asset(profile.hero.large)} 1100w`}
        sizes="(max-width: 767px) 100vw, 640px"
        width={profile.hero.width}
        height={profile.hero.height}
        alt="David Méa Andjou smiling, in a beige hoodie, black and white portrait"
        fetchPriority="high"
        decoding="async"
      />

      <div className="hero-top">
        <p className="role">
          <i aria-hidden="true" />
          <b>{profile.role}</b> <span className="sep">::</span> Ottawa
        </p>
        <p className="quote">{profile.quote}</p>
      </div>

      <div className="hero-meta">
        <div className="cta-row">
          <ResumeButton />
          <a className="btn" href={`mailto:${profile.email}`}>
            <IconMail /> Email
          </a>
        </div>
        <div className="cta-row">
          <SocialButtons size="sm" />
          <a className="scroll-cue" href="#about">
            <i aria-hidden="true" />
            Scroll
          </a>
        </div>
      </div>
      <a className="scroll-cue desk" href="#about" aria-label="Scroll to About">
        <i aria-hidden="true" />
        Scroll
      </a>
    </section>
  );
}

/* ------------------------------------------------------------------ 01 about */
const STATEMENT =
  "I'm a Software Engineering student at Carleton, building AI agents and full-stack apps. I treat every product I work on like my own business.";
const ACCENT = new Set(["own", "business."]);

function About() {
  const words = STATEMENT.split(" ");
  return (
    <section id="about" className="section pad" aria-labelledby="about-h">
      <Kick n="01">About</Kick>
      <Disp id="about-h" lines={[<>Hi, I&apos;m <em>David.</em></>]} />
      <p className="say" id="say">
        {words.map((w, i) => (
          <span key={i}>
            <span className={`w${ACCENT.has(w) ? " a" : ""}`}>{w}</span>{" "}
          </span>
        ))}
      </p>
      <div className="about-grid">
        <p className="rv">
          <strong>Right now</strong> I&apos;m a Software Engineer Co-op at 8x8, working on AI agents. Before that I spent
          8 months at Statistics Canada moving survey pipelines from SAS to R.
        </p>
        <p className="rv" style={{ ["--d" as string]: "0.1s" }}>
          <strong>On the side</strong> I run Dav&amp;Iv Design, a web agency, with Ivan Nkelefack, and I&apos;m building
          Bakan AI. I work in English and French.
        </p>
      </div>
      <dl className="stats">
        {[
          { v: 40, s: "%", l: "fewer tokens per AI incident investigation at 8x8" },
          { v: 20, s: "+", l: "survey data pipelines moved from SAS to R" },
          { v: 14, p: "$", s: "K+", l: "revenue from client work at Dav&Iv" },
          { v: 5, s: "+", l: "clients, mostly from referrals" },
        ].map((st, i) => (
          <div className="stat rv" key={i} style={{ ["--d" as string]: `${i * 0.08}s` }}>
            <dt className="sr-only">{st.l}</dt>
            <dd style={{ margin: 0 }}>
              <span className="v" aria-label={`${st.p ?? ""}${st.v}${st.s}`}>
                <span aria-hidden="true">
                  {st.p}
                  <span data-count={st.v}>{st.v}</span>
                  <sup>{st.s}</sup>
                </span>
              </span>
              <span className="l" aria-hidden="true">
                {st.l}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ------------------------------------------------------------------ 02 work */
function ClientGrid() {
  return (
    <div className="clients">
      <h4>Client work</h4>
      <ul className="cgrid">
        {profile.clientWork.map((c) => {
          const sub = [c.completed, c.tools.slice(0, 2).join(" · ")].filter(Boolean).join(" :: ");
          const inner = (
            <>
              <span className="th">
                {c.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={asset(c.image)} alt="" loading="lazy" decoding="async" width={640} height={400} />
                ) : (
                  <span className="ph" aria-hidden="true">
                    {c.title.split(" ")[0]}
                  </span>
                )}
              </span>
              <span className="tx">
                <span className="t">{c.title}</span>
                <span className="s">{sub || "Website"}</span>
              </span>
            </>
          );
          return (
            <li key={c.title} className="rv">
              {c.href ? (
                <a className="client" href={c.href} {...ext} title={c.description || undefined}>
                  {inner}
                  <span className="sr-only">
                    {c.description ? `: ${c.description}` : ""} ({c.linkLabel ?? "visit site"}, opens in a new tab)
                  </span>
                </a>
              ) : (
                <div className="client">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Case({ c, i, total }: { c: CaseStudy; i: number; total: number }) {
  const n = String(i + 1).padStart(2, "0");
  return (
    <article className="case" id={`case-${c.id}`} data-name={c.name} aria-labelledby={`case-${c.id}-h`}>
      <div className="case-top rv">
        <span className="case-idx" aria-hidden="true">
          {n}
        </span>
        <div className="case-meta">
          {c.status && <span className={`pill${c.status === "In progress" || c.status === "Current" ? " live" : ""}`}>{c.status}</span>}
          <span>{c.kicker}</span>
          <span className="mono" style={{ fontSize: 12 }}>
            {c.period}
          </span>
          <span className="mono" style={{ fontSize: 12 }} aria-hidden="true">
            {n} / {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>
      <h3 id={`case-${c.id}-h`} className="rv">
        {c.name}
      </h3>
      <p className="hl rv">{c.headline}</p>

      {c.id === "bakan-ai" && (
        <ol className="flow rv" aria-label="How Bakan AI works: video, transcript, cleaned text, Claude, LinkedIn post">
          {["▶ Video", "Transcript", "Filler words out", "Claude", "LinkedIn post"].map((s, k, a) => (
            <FlowStep key={s} s={s} last={k === a.length - 1} />
          ))}
        </ol>
      )}
      {c.id === "8x8" && (
        <ol className="flow rv" aria-label="Before building an agent: benchmark models, organize the context, measure on real cases, then build">
          {["Benchmark models", "Organize context", "Measure time + cost", "Build the agent"].map((s, k, a) => (
            <FlowStep key={s} s={s} last={k === a.length - 1} />
          ))}
        </ol>
      )}

      <div className="case-grid">
        <div className="blk rv">
          <h4>Problem</h4>
          <p>{c.problem}</p>
        </div>
        <div className="blk result rv">
          <h4>Result</h4>
          <ul>
            {c.result.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div className="blk rv">
          <h4>What I did</h4>
          <ul>
            {c.did.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div className="blk rv">
          <h4>Decisions &amp; trade-offs</h4>
          <ul>
            {c.decisions.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div className="blk learned wide rv">
          <h4>What I learned</h4>
          <p>{c.learned}</p>
        </div>
      </div>

      {c.id === "daviv" && <ClientGrid />}

      <div className="case-foot rv">
        <ul className="chips" aria-label={`${c.name} stack`}>
          {c.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {c.link && (
          <a className="btn primary" href={c.link.href} {...ext}>
            <IconPlay /> {c.link.label} <span className="sr-only">(video, opens in a new tab)</span>
            <IconArrow />
          </a>
        )}
        {c.note && <p className="note">{c.note}</p>}
      </div>
    </article>
  );
}

function FlowStep({ s, last }: { s: string; last: boolean }) {
  return (
    <>
      <li className={last ? "end" : undefined}>{s}</li>
      {!last && (
        <li className="arrow" aria-hidden="true">
          →
        </li>
      )}
    </>
  );
}

function Work() {
  return (
    <section id="work" className="section pad" aria-labelledby="work-h">
      <Kick n="02">Selected work</Kick>
      <div className="work-head">
        <Disp id="work-h" lines={[<>Selected</>, <><em>work</em></>]} />
        <p className="lede rv">
          Three case studies: the problem, what I did, the trade-offs, the result, and what I learned.
        </p>
      </div>
      <div className="progress" aria-hidden="true">
        <span>
          <b id="case-n">01</b> / {String(caseStudies.length).padStart(2, "0")} <span className="sep">::</span>{" "}
          <span id="case-name">{caseStudies[0].name}</span>
        </span>
        <span className="bar-track" id="case-prog">
          <span className="bar-fill" />
        </span>
      </div>
      {caseStudies.map((c, i) => (
        <Case key={c.id} c={c} i={i} total={caseStudies.length} />
      ))}
    </section>
  );
}

/* ------------------------------------------------------------------ 03 experience */
function Experience() {
  const [eightx8, statcan, daviv] = profile.experience;
  const uno = profile.projects.find((p) => p.name.startsWith("Uno"));
  const ed = profile.education;
  return (
    <section id="experience" className="section pad" aria-labelledby="xp-h">
      <Kick n="03">Experience</Kick>
      <Disp id="xp-h" lines={[<>Where I&apos;ve</>, <><em>worked</em></>]} />
      <ol className="xp">
        <li className="rv">
          <span className="when">
            {eightx8.start} – {eightx8.end}
          </span>
          <div>
            <h3>{eightx8.role}</h3>
            <p className="co">
              {eightx8.company} :: {eightx8.location}
            </p>
            <a className="jump" href="#case-8x8">
              AI agents, the work before the build. Read the case study ↑
            </a>
          </div>
        </li>
        <li className="rv">
          <span className="when">
            {statcan.start} – {statcan.end}
          </span>
          <div>
            <h3>{statcan.role}</h3>
            <p className="co">
              {statcan.company} :: {statcan.location}
            </p>
            <ul>
              {statcan.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </li>
        <li className="rv">
          <span className="when">
            {daviv.start} – {daviv.end}
          </span>
          <div>
            <h3>{daviv.role}</h3>
            <p className="co">
              {daviv.company} :: {daviv.location}
            </p>
            <a className="jump" href="#case-daviv">
              $14K+ in client work. Read the case study ↑
            </a>
          </div>
        </li>
      </ol>

      <div className="cards3">
        <div className="card rv">
          <h3>Education</h3>
          <p className="big">{ed.degree}</p>
          <p>
            {ed.school} :: {ed.location} :: {ed.period}
          </p>
          <p>{ed.details.join(" · ")}</p>
          <p>Extracurricular: {ed.extracurricular.join(" · ")}</p>
          <p>Languages: {profile.languages.join(", ")}</p>
        </div>
        {uno && (
          <div className="card rv" style={{ ["--d" as string]: "0.08s" }}>
            <h3>Other projects</h3>
            <p className="big">{uno.name}</p>
            <p>
              {uno.period} :: {uno.stack.join(" · ")}
            </p>
            <p>{uno.summary}</p>
            {uno.highlights.map((h) => (
              <p key={h}>{h}</p>
            ))}
          </div>
        )}
        <div className="card rv" style={{ ["--d" as string]: "0.16s" }}>
          <h3>Certificates</h3>
          <ul>
            {profile.certifications.map((c) => (
              <li key={c.name}>
                <a className="lnk" href={asset(c.file)} {...ext}>
                  {c.name} ({c.issuer}, {c.year}) <span className="sr-only">PDF, opens in a new tab</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 04 skills */
function Skills() {
  return (
    <section id="skills" className="section pad" aria-labelledby="skills-h">
      <Kick n="04">Skills</Kick>
      <Disp id="skills-h" lines={[<>What I <em>use</em></>]} />
      <div className="skills">
        {profile.skills.map((g) => (
          <div key={g.label} className="rv">
            <h3>{g.label}</h3>
            <ul className="chips hov">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 05 beyond code */
function Beyond() {
  return (
    <section id="beyond" className="section pad" aria-labelledby="beyond-h">
      <Kick n="05">Beyond code</Kick>
      <Disp id="beyond-h" lines={[<>Beyond</>, <><em>code</em></>]} />
      <div className="beyond">
        <div>
          <p className="big rv">
            As a kid I lacked confidence. Now I share my journey on Instagram to show that <em>anyone</em> can get
            here.
          </p>
          <p className="rv" style={{ marginTop: 24 }}>
            I make short videos about engineering and business. If one post helps someone believe they can do it
            too, it&apos;s worth it.
          </p>
          <p className="rv">I also organized Campus of Builders, a community of 30+ engineering students.</p>
        </div>
        <div className="ig rv">
          <span className="h">Instagram :: @itsdavidmea</span>
          <span className="n">
            ~300K
            <small>total views so far</small>
          </span>
          <a className="btn" href={profile.social.instagram} {...ext}>
            <IconInstagram /> Follow @itsdavidmea <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
      <p className="pull rv">
        Making the world a better place, <span>inspiring the new generation.</span>
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ 06 contact */
function Contact() {
  return (
    <section id="contact" className="section pad contact" aria-labelledby="contact-h">
      <Kick n="06">Contact</Kick>
      <Disp id="contact-h" lines={[<>Let&apos;s</>, <><em>talk.</em></>]} />
      <div className="contact-row">
        <div>
          <p className="lede rv">
            Open to Summer 2027 internships and co-ops in software and AI engineering. Based in Ottawa, open to
            relocating.
          </p>
          <a className="mail rv" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <div className="cta-row rv">
          <ResumeButton />
          <SocialButtons />
          <a className="btn" href={profile.social.instagram} {...ext}>
            <IconInstagram /> Instagram <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
      <footer className="foot">
        <span>© 2026 {profile.name} :: Built with Next.js</span>
        <span>Press ⌘K or / for the command menu</span>
        <a href="#top">
          <span className="roll" data-t="Back to top ↑">
            <span>Back to top ↑</span>
          </span>
        </a>
      </footer>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Chrome />
      <main id="content">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Beyond />
        <Contact />
      </main>
      <Motion />
    </>
  );
}
