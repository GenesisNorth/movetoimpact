"use client";
import { Link } from "@/components/Link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Ring } from "./Ring";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Tenth() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const st = { trigger: ref.current, start: "top 75%", end: "center center", scrub: 0.6 };
    gsap.from(".fig:last-child", { x: -330, y: -190, rotation: -120, transformOrigin: "50% 50%", ease: "power2.out", scrollTrigger: st });
    gsap.from(".ring", { rotation: -60, ease: "none", scrollTrigger: st });
  }, { scope: ref });
  return (
    <section ref={ref} className="tenth band-deep">
      <Ring filled={10} />
      <div>
        <h2 data-rise>The tenth place in the circle is yours.</h2>
        <p>Sponsor a student, bring your skills for a day, or put your school forward. Tell us what you can do and we will find the place for it.</p>
        <div className="row">
          <Link className="btn btn-o" href="/get-involved/">Get involved</Link>
          <Link className="btn btn-line" href="/get-involved/#give">See what a gift does</Link>
        </div>
      </div>
    </section>
  );
}
