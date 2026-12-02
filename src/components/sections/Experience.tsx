import { profile } from "@/data/profile";
import { asset, ext } from "@/lib";
import Kick from "@/components/ui/Kick";
import Disp from "@/components/ui/Disp";

export default function Experience() {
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
              {eightx8.company}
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
              {statcan.company}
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
              {daviv.company}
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
            {ed.school} :: {ed.period}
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
