import { profile } from "@/data/profile";
import Kick from "@/components/ui/Kick";
import Disp from "@/components/ui/Disp";

export default function Skills() {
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
