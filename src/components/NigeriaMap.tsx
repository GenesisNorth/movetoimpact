"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { mapSize, states } from "@/lib/nigeria";
import { anniversary } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const { locations, past } = anniversary;
const byState = new Map(states.map((s) => [s.name, s]));
const goFor = new Map(locations.map((l) => [l.state, l]));
const where = (l: (typeof locations)[number]) => l.pin ?? [byState.get(l.state)!.x, byState.get(l.state)!.y];

/** Nigeria with the ten 2027 locations lit in order, the three major events pulsing, and the states we have visited hatched. */
export function NigeriaMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<number | null>(null);
  const cur = on ? locations[on - 1] : null;

  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 65%", once: true } });
    tl.fromTo(".st", { opacity: 0 }, { opacity: 1, duration: 0.8, stagger: { each: 0.012, from: "random" }, ease: "power2.out", clearProps: "opacity" })
      .fromTo(".st-go", { fillOpacity: 0.08 }, { fillOpacity: 1, duration: 0.5, stagger: 0.16, ease: "power1.out", clearProps: "fillOpacity" }, "-=.3")
      .from(".pin", { scale: 0, transformOrigin: "50% 50%", duration: 0.7, stagger: 0.16, ease: "back.out(2.4)" }, "<")
      .from(".map-list li", { x: 24, opacity: 0, duration: 0.6, stagger: 0.08, ease: "expo.out" }, "<");
  }, { scope: ref });

  return (
    <div ref={ref} className="map" onPointerLeave={() => setOn(null)}>
      <figure className="map-fig">
        <svg viewBox={`0 0 ${mapSize.w} ${mapSize.h}`} role="img" aria-label="Map of Nigeria. The ten 2027 locations are highlighted: Abuja, Niger, Nasarawa, Rivers, Bayelsa, Akwa Ibom, Osun, Lagos, Ekiti and Ondo. Lagos, Oyo and Ogun, where we have worked so far, are hatched.">
          <defs>
            <pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="9" stroke="#fff" strokeWidth="3" strokeOpacity=".55" />
            </pattern>
          </defs>
          {states.map((s) => {
            const l = goFor.get(s.name);
            const cls = ["st", l && "st-go", l?.major && "st-major", l && on === l.n && "is-on", on && l && on !== l.n && "is-dim"].filter(Boolean).join(" ");
            return (
              <path key={s.name} d={s.d} className={cls}
                onPointerEnter={l ? () => setOn(l.n) : undefined}
                onClick={l ? () => setOn(l.n) : () => setOn(null)}>
                <title>{l ? `${l.n}. ${l.label}, ${l.place}` : s.name}</title>
              </path>
            );
          })}
          {past.map((p) => <path key={p} d={byState.get(p)!.d} className="st-past" />)}
          {locations.map((l) => {
            const [x, y] = where(l);
            return (
              <g key={l.n} className={`pin${l.major ? " pin-major" : ""}${on === l.n ? " is-on" : ""}`} transform={`translate(${x} ${y})`} aria-hidden>
                {l.major && <circle className="pin-pulse" r="22" />}
                <circle className="pin-dot" r="17" />
                <text dy="6">{l.n}</text>
              </g>
            );
          })}
        </svg>
        <figcaption className="map-key">
          <span><i className="k-go" />2027 location</span>
          <span><i className="k-major" />Major academic event</span>
          <span><i className="k-past" />Where we have been</span>
        </figcaption>
      </figure>

      <div className="map-side">
        <div className="map-now" aria-live="polite">
          {cur ? (
            <>
              <p className="map-now-n">{String(cur.n).padStart(2, "0")}</p>
              <h3>{cur.label}</h3>
              <p className="meta">{cur.place}</p>
              <p>{cur.major
                ? "A major academic event: spelling bee, mathematics and essay competitions, and 100 pairs of school shoes."
                : "An essay competition with a ₦200,000 prize, and 100 pairs of school shoes."}</p>
            </>
          ) : (
            <>
              <p className="map-now-n">10</p>
              <h3>locations, one school in each</h3>
              <p>Point at a state, or pick one below, to see what happens there.</p>
            </>
          )}
        </div>
        <ol className="map-list">
          {locations.map((l) => (
            <li key={l.n}>
              <button type="button" className={l.major ? "is-major" : undefined} aria-pressed={on === l.n} onPointerEnter={() => setOn(l.n)} onFocus={() => setOn(l.n)} onClick={() => setOn(l.n)}>
                <span className="map-list-n">{l.n}</span>{l.label}{l.major && <span className="sr-only"> (major academic event)</span>}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
