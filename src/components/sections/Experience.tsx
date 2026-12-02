import { profile } from "@/data/profile";
import Kick from "@/components/ui/Kick";
import Disp from "@/components/ui/Disp";

export default function Experience() {
  const [eightx8, statcan, daviv] = profile.experience;
  const ed = profile.education;
  return (
    <section id="experience" className="section pad" aria-labelledby="xp-h">
      <Kick id="experience" />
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
      </div>
    </section>
  );
}
