"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Ring } from "./Ring";
import { testimonial } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The 2024 video testimonial. Until someone presses play, only our own poster image loads;
 * the YouTube player (privacy-enhanced mode) loads on demand and starts at once.
 */
export function Testimonial() {
  const ref = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);
  const { id, title, quote, poster, posterSmall, when } = testimonial;

  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(".tv-frame", { scale: 0.86, borderRadius: "48px" }, {
      scale: 1, borderRadius: "28px", ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top bottom", end: "center center", scrub: 0.6 },
    });
    gsap.from(".tv-quote", { y: 50, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".tv-frame", start: "top 70%", once: true } });
  }, { scope: ref });

  return (
    <section ref={ref} className="tv band-deep" aria-labelledby="tv-h">
      <div className="wrap section">
        <div className="tv-head">
          <p className="meta">In their own words · {when}</p>
          <h2 data-rise id="tv-h">Hear it from the people we visit.</h2>
        </div>
        <div className="tv-frame">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          ) : (
            <button type="button" className="tv-poster" onClick={() => setPlaying(true)} aria-label={`Play the video: ${title}`}>
              <img src={poster} srcSet={`${posterSmall} 800w, ${poster} 1280w`} sizes="(max-width: 1520px) 92vw, 1400px" alt="" loading="lazy" />
              <span className="tv-shade" aria-hidden />
              <span className="tv-play" aria-hidden>
                <Ring filled={10} />
                <span className="tv-tri" />
              </span>
              <span className="tv-quote" aria-hidden>“{quote}”</span>
              <span className="tv-cta" aria-hidden>Watch the testimonial</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
