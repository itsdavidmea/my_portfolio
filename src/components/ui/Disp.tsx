import type React from "react";

/** Big editorial heading; each line slides up when it enters the viewport. */
export default function Disp({ id, lines, as: Tag = "h2" }: { id?: string; lines: React.ReactNode[]; as?: "h2" | "p" }) {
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
