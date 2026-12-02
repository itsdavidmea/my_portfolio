import { profile } from "@/data/profile";
import { ext } from "@/lib";
import Kick from "@/components/ui/Kick";
import Disp from "@/components/ui/Disp";

export default function ClientWork() {
  const live = profile.clientWork.filter((c) => c.href).length;
  return (
    <section id="clients" className="section pad" aria-labelledby="clients-h">
      <Kick id="clients" />
      <div className="work-head">
        <Disp id="clients-h" lines={[<>Sites I&apos;ve</>, <><em>shipped</em></>]} />
        <p className="lede rv">
          {profile.clientWork.length} client projects through Dav&amp;Iv Design, {live} of them live. Click any to visit.
        </p>
      </div>
      <div className="clients">
      <ul className="cgrid">
        {profile.clientWork.map((c) => {
          const sub = [c.completed, c.tools.slice(0, 2).join(" · ")].filter(Boolean).join(" :: ");
          const inner = (
            <>
              <span className="th">
                {c.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.image.src} alt="" loading="lazy" decoding="async" width={640} height={400} />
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
    </section>
  );
}
