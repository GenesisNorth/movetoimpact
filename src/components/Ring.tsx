const C = 300;
const f = (n: number) => n.toFixed(2);
const pt = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${f(C + r * Math.cos(a))} ${f(C + r * Math.sin(a))}`;
};
/** One figure from the logo: a curved body with a round head, bent around the circle. */
const body = (mid: number) => {
  const h = 13.5, R = 296, r = 258;
  return `M${pt(R, mid - h)}A${R} ${R} 0 0 1 ${pt(R, mid + h)}L${pt(r, mid + h)}A${r} ${r} 0 0 0 ${pt(r, mid - h)}Z`;
};

/**
 * Ten figures in a circle, one for each edition. `filled` sets how many are solid;
 * the rest are drawn as open outlines.
 */
export function Ring({ filled = 9, className }: { filled?: number; className?: string }) {
  return (
    <svg className={`ring ${className ?? ""}`} viewBox="0 0 600 600" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => {
        const mid = i * 36 - 90;
        const [x, y] = pt(233, mid).split(" ");
        return (
          <g key={i} className={`fig ${i % 2 ? "fig-t" : "fig-o"} ${i < filled ? "is-on" : ""}`} style={{ "--i": i } as React.CSSProperties}>
            <path className="fig-body" d={body(mid)} />
            <circle className="fig-head" cx={x} cy={y} r="14.5" />
          </g>
        );
      })}
    </svg>
  );
}
