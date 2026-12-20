"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

/** Site-wide motion: smooth scrolling, headline reveals and photo reveals. */
export function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.12, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, [path]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: gsap.Context | undefined;
    let live = true;
    document.fonts.ready.then(() => {
      if (!live) return;
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
          SplitText.create(el, {
            type: "lines", mask: "lines", autoSplit: true, linesClass: "line",
            onSplit: (s) => gsap.from(s.lines, {
              yPercent: 105, duration: 1.1, ease: "expo.out", stagger: 0.09,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-open]").forEach((el) => {
          gsap.from(el, {
            clipPath: "circle(18% at 50% 50%)", duration: 1.5, ease: "expo.out", clearProps: "clipPath",
            scrollTrigger: { trigger: el, start: "top 82%", once: true },
          });
          const img = el.querySelector("img");
          if (img) gsap.fromTo(img, { scale: 1.16 }, {
            scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      });
      ScrollTrigger.refresh();
    });
    return () => { live = false; ctx?.revert(); };
  }, [path]);

  return null;
}
