import type React from "react";

/** Section label, e.g. "■ 02 :: Selected work" */
export default function Kick({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="kick rv" aria-hidden="true">
      <i />
      <b>{n}</b> <span className="sep">::</span> {children}
    </p>
  );
}
