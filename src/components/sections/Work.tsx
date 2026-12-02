import { caseStudies } from "@/data/work";
import { profile } from "@/data/profile";
import Kick from "@/components/ui/Kick";
import Disp from "@/components/ui/Disp";
import CaseStudyCard from "@/components/sections/work/CaseStudyCard";

export default function Work() {
  // projects that already have a case study above are not repeated
  const others = profile.projects.filter((p) => !caseStudies.some((c) => c.name === p.name));
  return (
    <section id="work" className="section pad" aria-labelledby="work-h">
      <Kick id="work" />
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
        <CaseStudyCard key={c.id} c={c} i={i} total={caseStudies.length} />
      ))}
      {others.length > 0 && (
        <div className="cards3">
          {others.map((p, i) => (
            <div key={p.name} className="card rv" style={{ ["--d" as string]: `${i * 0.08}s` }}>
              <h3>Other projects</h3>
              <p className="big">{p.name}</p>
              <p>
                {p.period} :: {p.stack.join(" · ")}
              </p>
              <p>{p.summary}</p>
              {p.highlights.map((h) => (
                <p key={h}>{h}</p>
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
