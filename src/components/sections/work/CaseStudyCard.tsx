import { type CaseStudy } from "@/data/work";
import { IconArrow, IconPlay } from "@/components/ui/icons";
import FlowStep from "@/components/sections/work/FlowStep";
import { ext } from "@/lib";

export default function CaseStudyCard({ c, i, total }: { c: CaseStudy; i: number; total: number }) {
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

      {c.id === "daviv" && (
        <a className="jump rv" href="#clients">
          See all the client sites ↓
        </a>
      )}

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
