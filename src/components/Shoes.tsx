"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { anniversary } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** 1,000 dots: a block of 100 pairs of shoes for each of the ten schools. */
export function Shoes() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const st = { trigger: ref.current, start: "top 70%", once: true };
    gsap.utils.toArray<HTMLElement>(".shoe-block").forEach((b, i) => {
      gsap.from(b.querySelectorAll("i"), { scale: 0, opacity: 0, duration: 0.5, ease: "back.out(3)", stagger: { each: 0.006, from: "start" }, delay: i * 0.18, scrollTrigger: st });
    });
    const el = ref.current!.querySelector<HTMLElement>(".shoes-n b")!, o = { v: 0 };
    gsap.to(o, { v: 1000, duration: 2.6, ease: "power2.out", scrollTrigger: st, onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString("en-NG"); } });
  }, { scope: ref });

  return (
    <div ref={ref} className="shoes">
      <p className="shoes-n"><b>1,000</b><span>pairs of school shoes and sandals</span></p>
      <ul className="shoe-grid">
        {anniversary.locations.map((l) => (
          <li key={l.n} className="shoe-block">
            <div aria-hidden>{Array.from({ length: anniversary.shoesPerSchool }, (_, k) => <i key={k} />)}</div>
            <p><strong>100</strong> {l.label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
