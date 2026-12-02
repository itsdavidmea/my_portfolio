import { caseStudies } from "@/data/work";
import Kick from "@/components/ui/Kick";
import Disp from "@/components/ui/Disp";
import CaseStudyCard from "@/components/sections/work/CaseStudyCard";

export default function Work() {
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
        <CaseStudyCard key={c.id} c={c} i={i} total={caseStudies.length} />
      ))}
    </section>
  );
}
