"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { impact } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** The running totals. Each figure counts up from zero when it scrolls into view. */
export function Impact() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.utils.toArray<HTMLElement>(".impact-n b").forEach((el, i) => {
      const end = Number(el.dataset.n), o = { v: 0 };
      gsap.to(o, {
        v: end, duration: 1.8, delay: i * 0.12, ease: "expo.out",
        onUpdate: () => { el.textContent = String(Math.round(o.v)); },
        scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
      });
    });
    gsap.from(".impact li", { y: 40, opacity: 0, duration: 1.1, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 75%", once: true } });
  }, { scope: ref });

  return (
    <section ref={ref} className="band-deep">
      <div className="wrap section">
        <h2 data-rise className="measure">What nine years add up to</h2>
        <ul className="impact">
          {impact.map((s) => (
            <li key={s.unit}>
              <p className="impact-n"><b data-n={s.figure}>{s.figure}</b>{s.suffix}</p>
              <h3>{s.unit}</h3>
              <p className="meta">{s.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
