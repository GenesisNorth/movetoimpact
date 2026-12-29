import type { Metadata } from "next";
import { Link } from "@/components/Link";
import { Ring } from "@/components/Ring";
import { NigeriaMap } from "@/components/NigeriaMap";
import { Shoes } from "@/components/Shoes";
import { Budget } from "@/components/Budget";
import { Money } from "@/components/Currency";
import { anniversary, naira, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Move to Impact @ 10",
  description: "10 years. 10 states. One mission. In 2027 we take Move to Impact to ten secondary schools across Nigeria, with essay competitions, three major academic events and 1,000 pairs of school shoes.",
};

const { prizes } = anniversary;
const places = ["First", "Second", "Third"];

export default function Ten() {
  return (
    <>
      <section className="ten-lead band-deep">
        <div className="ten-mark" aria-hidden>
          <span className="ten-one">1</span>
          <div className="ten-zero"><Ring filled={10} /><span>2027</span></div>
        </div>
        <div className="wrap ten-copy">
          <p className="meta">Move to Impact @ 10</p>
          <h1 data-rise>{anniversary.title}</h1>
          <p className="ten-theme">{anniversary.theme}</p>
          <p className="ten-when">{anniversary.period}</p>
        </div>
      </section>

      <section className="creed wrap">
        <h2 data-rise>Ten years of impact is worth celebrating. We think the best way to celebrate it is with more impact.</h2>
        <div>
          <p>In nine years we have visited more than 14 secondary schools across three states: Lagos, Oyo and Ogun.</p>
          <p>For our tenth year we are going further than ever. Ten locations across Nigeria, one secondary school in each, with academic competitions and new school shoes for the students.</p>
        </div>
      </section>

      <section className="band-deep ten-map">
        <div className="wrap section">
          <h2 data-rise className="measure">From three states to ten</h2>
          <NigeriaMap />
          <p className="map-credit">State boundaries: GRID3, via geoBoundaries (CC BY 4.0).</p>
        </div>
      </section>

      <section className="wrap section">
        <h2 data-rise className="measure">Two kinds of day</h2>
        <div className="days">
          <article className="day">
            <p className="day-n">10</p>
            <h3>Every school writes</h3>
            <p>All ten schools host an essay competition, so students can put their ideas on paper, show what they can do and compete for a cash prize.</p>
            <ul className="tags"><li>Essay</li></ul>
          </article>
          <article className="day day-major">
            <p className="day-n">3</p>
            <h3>Three schools take the big stage</h3>
            <p>Abuja, Port Harcourt and Osun host major academic events, with three competitions in one day.</p>
            <ul className="tags"><li>Spelling bee</li><li>Mathematics</li><li>Essay</li></ul>
          </article>
        </div>
      </section>

      <section className="band-orange">
        <div className="wrap section">
          <div className="split">
            <div>
              <h2 data-rise>New shoes for 100 students in every school.</h2>
              <p>Part of our commitment to children’s education is making sure they can walk to school comfortably. Across ten schools, that comes to a thousand pairs.</p>
            </div>
          </div>
          <Shoes />
        </div>
      </section>

      <section className="wrap section">
        <h2 data-rise className="measure">Prizes worth working for</h2>
        <div className="purse">
          <div className="purse-group">
            <p className="meta">Abuja, Port Harcourt and Osun</p>
            <div className="purse-row">
              {prizes.major.map((p) => (
                <article key={p.title} className="purse-card">
                  <h3>{p.title}</h3>
                  <ol>
                    {p.places.map((v, i) => (
                      <li key={i}><span>{p.places.length > 1 ? places[i] : "Winner"}</span><strong><Money n={v} /></strong></li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>
          <div className="purse-group">
            <p className="meta">The other seven schools</p>
            <article className="purse-card purse-solo">
              <h3>{prizes.other.title}</h3>
              <ol><li><span>Winner, in each school</span><strong><Money n={prizes.other.places[0]} /></strong></li></ol>
            </article>
          </div>
        </div>
      </section>

      <section className="band-deep">
        <div className="wrap section split budget-wrap">
          <div>
            <h2 data-rise>What it will take</h2>
            <p>Our preliminary budget covers the shoes and the competition prizes.</p>
            <p className="small">It does not yet include transport, logistics, accommodation, event production, publicity, documentation, coordination or other running costs. We will cost those separately.</p>
          </div>
          <Budget />
        </div>
      </section>

      <section className="wrap section">
        <h2 data-rise className="measure">Nine months, ten schools</h2>
        <div className="months" aria-label="The project runs from February to October 2027">
          {["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"].map((m) => <span key={m}>{m}</span>)}
        </div>
        <ol className="phases">
          {anniversary.phases.map((p, i) => <li key={p}><span>{String(i + 1).padStart(2, "0")}</span>{p}</li>)}
        </ol>
      </section>

      <section className="band-teal">
        <div className="wrap section ten-cta">
          <h2 data-rise>Be part of the milestone.</h2>
          <p>We invite individuals, organisations, corporate partners and every well-meaning Nigerian to help take Move to Impact to ten locations.</p>
          <div className="row">
            <Link className="btn btn-o" href="/get-involved/#contact">Partner with us</Link>
            <a className="btn btn-line" href={whatsappLink("Hello Move to Impact, I would like to support Move to Impact @ 10.")} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
