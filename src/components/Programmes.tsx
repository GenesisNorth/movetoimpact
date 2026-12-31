"use client";
import { useEffect, useRef, useState } from "react";
import { programmes } from "@/lib/site";

export function Programmes() {
  const [at, setAt] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setAt(Number((e.target as HTMLElement).dataset.i));
    }), { rootMargin: "-48% 0px -50% 0px" });
    list.current!.querySelectorAll("[data-i]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="prog">
      <div className="prog-stage" aria-hidden="true">
        {programmes.map((p, i) => <img key={p.title} src={p.image.src} alt="" data-on={i === at} loading="lazy" style={p.image.pos ? { objectPosition: p.image.pos } : undefined} />)}
      </div>
      <div ref={list}>
        {programmes.map((p, i) => (
          <article key={p.title} data-i={i} data-on={i === at} onPointerEnter={(e) => e.pointerType === "mouse" && setAt(i)}>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <img src={p.image.src} alt={p.image.alt} loading="lazy" style={p.image.pos ? { objectPosition: p.image.pos } : undefined} />
          </article>
        ))}
      </div>
    </div>
  );
}
