import type { Metadata } from "next";
import { Tenth } from "@/components/Tenth";
import { Ring } from "@/components/Ring";
import { christmas, editions } from "@/lib/site";

export const metadata: Metadata = { title: "Our story", description: "Every Move to Impact edition since 2018, from one community in Ajegunle to ten schools and Ibadan." };

export default function Story() {
  return (
    <>
      <section className="lead band-teal">
        <Ring className="lead-ring" />
        <div className="wrap">
          <h1 data-rise>It started with a page on social media.</h1>
          <p>In April 2018 our team found the Ajegunle community online, and went. We have been going ever since.</p>
        </div>
      </section>
      <div className="chapters wrap">
        {editions.map((e) => (
          <article key={e.n} id={`edition-${e.n}`} className={e.image ? "has-img" : ""}>
            <p className="chapter-year">{e.year}</p>
            <div className="chapter-text">
              <p className="meta">{e.when}, {e.place}</p>
              <h2 data-rise>{e.title}</h2>
              {e.body.map((b) => <p key={b}>{b}</p>)}
              {e.facts && <ul className="facts">{e.facts.map((f) => <li key={f}>{f}</li>)}</ul>}
            </div>
            {e.image && <div className="chapter-img" data-open><img src={e.image.src} alt={e.image.alt} loading="lazy" style={{ objectPosition: e.image.pos }} /></div>}
          </article>
        ))}
      </div>
      <section className="band-orange">
        <div className="wrap section">
          <h2 data-rise className="measure">The Christmas editions</h2>
          <div className="xmas">
            {christmas.map((c) => (
              <div key={c.when}><p className="xmas-n">{c.figure}</p><h3>{c.unit}</h3><p>{c.text}</p><p className="meta">{c.when}</p></div>
            ))}
          </div>
        </div>
      </section>
      <Tenth />
    </>
  );
}
