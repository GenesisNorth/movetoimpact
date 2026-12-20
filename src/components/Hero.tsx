"use client";
import { Link } from "@/components/Link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Ring } from "./Ring";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Where the laughing faces sit in the photo, as fractions of its width and height.
const FOCUS = { x: 0.64, y: 0.36 };
const PHOTO_RATIO = 2400 / 1600;

/** The "10": a photo seen through the zero, which opens to fill the screen on scroll. */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const $ = <T extends Element>(s: string) => root.current!.querySelector(s) as unknown as T;
    const stage = $<HTMLElement>(".hero-stage"), slot = $<HTMLElement>(".hero-zero");
    const photo = $<HTMLElement>(".hero-photo"), img = $<HTMLImageElement>(".hero-photo img");
    const one = $<HTMLElement>(".hero-one"), copy = $<HTMLElement>(".hero-copy");
    const end = $<HTMLElement>(".hero-end"), shade = $<HTMLElement>(".hero-shade");
    let g = { cx: 0, cy: 0, r: 0, max: 1, dx: 0, dy: 0, fx: 1, fy: 1, w: 1, h: 1 };

    const measure = () => {
      const w = stage.clientWidth, h = stage.clientHeight;
      const d = slot.offsetWidth, cx = slot.offsetLeft + d / 2, cy = slot.offsetTop + d / 2;
      const iw = Math.max(w, h * PHOTO_RATIO), ih = iw / PHOTO_RATIO;
      const px = parseFloat(getComputedStyle(img).objectPosition) / 100;
      const r = d * (212 / 600);
      const far = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy));
      const fx = (w - iw) * px + iw * FOCUS.x, fy = (h - ih) / 2 + ih * FOCUS.y;
      const dx = cx - fx, dy = cy - fy;
      img.style.transformOrigin = `${fx}px ${fy}px`;
      g = { cx, cy, r, max: (far / r) * 1.02, dx, dy, fx, fy, w, h };
    };
    const clamp = gsap.utils.clamp(0, 1);
    const ease = gsap.parseEase("power2.inOut");
    const draw = (p: number) => {
      const t = ease(clamp(p / 0.78));
      const s = 1 + (g.max - 1) * t;
      photo.style.clipPath = t >= 1 ? "none" : `circle(${g.r * s}px at ${g.cx}px ${g.cy}px)`;
      // Scale the photo just enough that its edges never show inside the opening.
      const R = g.r * s, x = g.fx + g.dx * (1 - t), y = g.fy + g.dy * (1 - t);
      const zoom = Math.max(1,
        (x - Math.max(0, g.cx - R)) / g.fx, (Math.min(g.w, g.cx + R) - x) / (g.w - g.fx),
        (y - Math.max(0, g.cy - R)) / g.fy, (Math.min(g.h, g.cy + R) - y) / (g.h - g.fy));
      img.style.transform = `translate(${g.dx * (1 - t)}px, ${g.dy * (1 - t)}px) scale(${zoom})`;
      slot.style.transform = `scale(${s}) rotate(${p * 50}deg)`;
      slot.style.visibility = t > 0.9 ? "hidden" : "";
      one.style.transform = `translateX(${-p * 170}%)`;
      one.style.opacity = String(1 - clamp((p - 0.1) / 0.3));
      const c = clamp(p / 0.25);
      copy.style.opacity = String(1 - c);
      copy.style.transform = `translateY(${-c * 40}px)`;
      copy.style.visibility = c >= 1 ? "hidden" : "";
      const e = clamp((p - 0.72) / 0.2);
      end.style.opacity = shade.style.opacity = String(e);
      end.style.transform = `translateY(${(1 - e) * 36}px)`;
    };
    measure(); draw(0);
    const st = ScrollTrigger.create({
      trigger: root.current, start: "top top", end: "bottom bottom", scrub: true,
      onRefresh: (s) => { measure(); draw(s.progress); },
      onUpdate: (s) => draw(s.progress),
    });
    return () => st.kill();
  }, { scope: root });

  return (
    <section ref={root} className="hero">
      <div className="hero-stage">
        <div className="hero-one" aria-hidden="true">1</div>
        <div className="hero-photo">
          <img src="/images/students-1400.webp" srcSet="/images/students-800.webp 800w, /images/students-1400.webp 1400w, /images/students-2400.webp 2400w" sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" fetchPriority="high" alt="Students in yellow and pink uniforms laughing together under a canopy" />
        </div>
        <div className="hero-zero"><Ring /></div>
        <div className="hero-shade" />
        <div className="hero-copy">
          <h1>Building tomorrow, today.</h1>
          <p>For our 10th anniversary we are celebrating the students, schools and mothers we keep going back to.</p>
          <div className="row">
            <Link className="btn btn-o" href="/get-involved/">Join the tenth</Link>
            <Link className="btn btn-line" href="/story/">See our story</Link>
          </div>
        </div>
        <p className="hero-end">This is who we show up for.</p>
      </div>
    </section>
  );
}
