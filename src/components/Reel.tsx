"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { pick, small, srcSet } from "@/lib/gallery";
import { Link } from "./Link";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const rows = [
  pick("e8-137", "e9-146", "abk-024", "e8-027", "e9-095", "e8-123", "abk-010"),
  pick("e9-089", "e8-088", "abk-086", "e9-073", "e8-126", "e9-038", "e8-153"),
];

/** Two rows of photos that slide past each other as the page scrolls. */
export function Reel() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.utils.toArray<HTMLElement>(".reel-row").forEach((row, i) => {
      const far = () => -(row.scrollWidth - innerWidth);
      gsap.fromTo(row, { x: () => (i ? far() * 0.75 : 0) }, {
        x: () => (i ? 0 : far() * 0.75), ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.5, invalidateOnRefresh: true },
      });
    });
  }, { scope: ref });
  return (
    <section className="reel" ref={ref}>
      <div className="wrap reel-head">
        <h2 data-rise>Lagos, Ibadan, Abeokuta. See the days for yourself.</h2>
        <Link className="btn btn-o" href="/gallery/">Open the gallery</Link>
      </div>
      {rows.map((r, i) => (
        <div key={i} className="reel-row">
          {r.map((p) => <img key={p.id} src={small(p)} srcSet={srcSet(p)} sizes="(max-width: 820px) 70vw, 40vw" width={p.w} height={p.h} alt={p.alt} loading="lazy" />)}
        </div>
      ))}
    </section>
  );
}
