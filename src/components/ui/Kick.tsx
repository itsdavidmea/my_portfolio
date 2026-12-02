import { section, type SectionId } from "@/data/sections";

/** Section label, e.g. "■ 02 :: Client work". Number and label come from src/data/sections.ts. */
export default function Kick({ id }: { id: SectionId }) {
  const { n, label } = section(id);
  return (
    <p className="kick rv" aria-hidden="true">
      <i />
      <b>{n}</b> <span className="sep">::</span> {label}
    </p>
  );
}
