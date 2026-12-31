import type { Metadata } from "next";
import { Tenth } from "@/components/Tenth";
import { Ring } from "@/components/Ring";
import { Strip } from "@/components/Strip";
import { Founder } from "@/components/Founder";
import { Testimonial } from "@/components/Testimonial";
import { pick } from "@/lib/gallery";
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
      <Founder full />
      <div className="chapters wrap">
        {editions.map((e) => (
          <article key={e.n} id={`edition-${e.n}`} className={e.image ? "has-img" : ""}>
            <p className="chapter-year">{e.year}</p>
            <div className="chapter-text">
              <p className="meta">{e.when}, {e.place}</p>
              <h2 data-rise>{e.title}</h2>
              {e.body.map((b) => <p key={b}>{b}</p>)}
              {e.facts && <ul className="facts">{e.facts.map((f) => <li key={f}>{f}</li>)}</ul>}
              {e.day && <p className="after">{e.day.text}</p>}
            </div>
            {e.image && <div className="chapter-img" data-open><img src={e.image.src} alt={e.image.alt} loading="lazy" style={{ objectPosition: e.image.pos }} /></div>}
            {e.day && <Strip photos={pick(...e.day.photos)} album={e.day.album} label={e.day.label} />}
          </article>
        ))}
      </div>
      <section className="band-teal abk">
        <div className="wrap section">
          <div className="split">
            <div>
              <p className="meta">October 2026, Abeokuta</p>
              <h2 data-rise>Back to School Edition</h2>
              <p>On 9 October, we visited Baptist Girls College, Idi-Aba, Abeokuta, where students participated in interactive sessions, shared their thoughts and showcased their confidence. We also distributed brand-new sandals, ensuring students had the right fit as they prepared for a new school term.</p>
            </div>
            <div className="disc" data-open><img src="/images/gallery/abk-086-1600.webp" alt="Students on the school steps holding their new sandals, with the team behind them" loading="lazy" /></div>
          </div>
          <Strip photos={pick("abk-010", "abk-042", "abk-032")} album="abeokuta" label="See the Abeokuta photos" />
        </div>
      </section>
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
      <Testimonial />
      <Tenth />
    </>
  );
}
