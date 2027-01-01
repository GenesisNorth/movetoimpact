"use client";
import { Link } from "@/components/Link";
import { useEffect, useRef, useState } from "react";
import { editions, tenth } from "@/lib/site";
import { Ring } from "./Ring";

/** Scroll through the editions; the circle turns and fills, one figure for each year. */
export function Circle() {
  const [at, setAt] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setAt(Number((e.target as HTMLElement).dataset.i));
    }), { rootMargin: "-55% 0px -44% 0px" });
    list.current!.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  const all = [...editions, tenth];
  return (
    <section className="circle band-deep">
      <div className="circle-stick">
        <div className="circle-dial" style={{ "--turn": `${-at * 36}deg` } as React.CSSProperties}>
          <Ring filled={Math.min(at + 1, 9)} />
          <p className="circle-year" aria-hidden="true" key={at}>{all[at].year}<span>{at < 9 ? `Edition ${at + 1}` : "Edition ten"}</span></p>
        </div>
      </div>
      <div className="circle-text">
        <h2 data-rise>Nine editions, and one place still open.</h2>
        <ol ref={list}>
          {all.map((e, i) => (
            <li key={e.n} data-i={i} data-on={i === at}>
              <p className="meta">{e.when}{"place" in e ? `, ${e.place}` : ""}</p>
              <h3>{e.title}</h3>
              {i < editions.length ? editions[i].body.map((b) => <p key={b}>{b}</p>) : <p>{e.short}</p>}
              {i === 9 && <Link className="btn btn-o" href="/get-involved/">Take your place</Link>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
