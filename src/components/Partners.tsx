"use client";
import { useEffect, useRef } from "react";
import { partners } from "@/lib/site";

/** The brands and foundations behind our editions, as an even wall of logos. */
export function Partners() {
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = list.current!;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.in = "true"; io.disconnect(); } }, { rootMargin: "0px 0px -15% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="wrap section partners-wrap" aria-labelledby="partners-h">
      <div className="partners-head">
        <p className="meta">Our partners</p>
        <h2 data-rise id="partners-h">The partners who move with us.</h2>
        <p>Brands and foundations who give their time, products and support so that every edition is a success.</p>
      </div>
      <ul className="partners" ref={list}>
        {partners.map((p, i) => (
          <li key={p.name} className={p.cover ? "partner partner-cover" : "partner"} style={{ "--i": i } as React.CSSProperties} title={p.name}>
            <img src={p.logo} alt={p.name} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </section>
  );
}
