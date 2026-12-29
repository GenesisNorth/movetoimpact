"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { anniversary, naira } from "@/lib/site";
import { Money, useLocal } from "./Currency";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const total = anniversary.budget.reduce((s, b) => s + b.amount, 0);

/** The preliminary budget: a running total and one bar split by line item. */
export function Budget() {
  const ref = useRef<HTMLDivElement>(null);
  const { local } = useLocal();
  const fx = local(total);
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const st = { trigger: ref.current, start: "top 70%", once: true };
    const el = ref.current!.querySelector<HTMLElement>(".budget-total")!, o = { v: 0 };
    gsap.to(o, { v: total, duration: 2.2, ease: "power3.out", scrollTrigger: st, onUpdate: () => { el.textContent = naira(Math.round(o.v / 1000) * 1000); } });
    gsap.from(".budget-bar span", { scaleX: 0, transformOrigin: "0 50%", duration: 1.2, stagger: 0.18, ease: "expo.out", scrollTrigger: st });
  }, { scope: ref });

  return (
    <div ref={ref} className="budget">
      <p className="budget-total">{naira(total)}</p>
      {fx && <p className="budget-fx">About {fx}</p>}
      <div className="budget-bar" aria-hidden>
        {anniversary.budget.map((b) => <span key={b.label} style={{ flexGrow: b.amount }} />)}
      </div>
      <ul className="budget-lines">
        {anniversary.budget.map((b) => (
          <li key={b.label}><i aria-hidden /><span>{b.label}<small>{b.note}</small></span><strong><Money n={b.amount} /></strong></li>
        ))}
      </ul>
    </div>
  );
}
