import Kick from "@/components/ui/Kick";
import Disp from "@/components/ui/Disp";

const STATEMENT =
  "I'm a Software Engineering student at Carleton, building AI agents and full-stack apps. I treat every product I work on like my own business.";
const ACCENT = new Set(["own", "business."]);

export default function About() {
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
