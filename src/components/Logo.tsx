import { MARK, WORD } from "@/lib/logo";

export function Logo({ mono = false, className }: { mono?: boolean; className?: string }) {
  const fill = { o: mono ? "currentColor" : "#FA4516", t: mono ? "currentColor" : "#20CDCF" };
  return (
    <svg className={className} viewBox="0 0 277 69.2" role="img" aria-label="Move to Impact">
      <g className="logo-mark">{MARK.map((m, i) => <path key={i} d={m.d} fill={fill[m.c]} />)}</g>
      <path d={WORD} fill={fill.t} />
    </svg>
  );
}
