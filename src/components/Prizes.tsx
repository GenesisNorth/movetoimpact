"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { prizes } from "@/lib/site";
import { Money } from "./Currency";

gsap.registerPlugin(ScrollTrigger, useGSAP);
const top = Math.max(...prizes.map((p) => p.amount));

export function Prizes() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from(".prize-disc", {
      scale: 0, duration: 1.3, ease: "elastic.out(1, 0.7)", stagger: 0.16,
      scrollTrigger: { trigger: ref.current, start: "top 70%", once: true },
    });
  }, { scope: ref });
  return (
    <div className="prizes" ref={ref}>
      {prizes.map((p) => (
        <div key={p.year} className="prize" style={{ "--k": Math.sqrt(p.amount / top) } as React.CSSProperties}>
          <div className="prize-disc" />
          <p><strong><Money n={p.amount} /></strong>{p.year}</p>
        </div>
      ))}
    </div>
  );
}
