import { profile } from "@/data/profile";
import { ext } from "@/lib";

export default function ClientGrid() {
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
  );
}
