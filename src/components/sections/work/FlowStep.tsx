

export default function FlowStep({ s, last }: { s: string; last: boolean }) {
  return (
    <>
      <li className={last ? "end" : undefined}>{s}</li>
      {!last && (
        <li className="arrow" aria-hidden="true">
          →
        </li>
      )}
    </>
  );
}
