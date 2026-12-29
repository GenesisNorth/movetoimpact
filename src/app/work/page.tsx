import type { Metadata } from "next";
import { Programmes } from "@/components/Programmes";
import { Prizes } from "@/components/Prizes";
import { Tenth } from "@/components/Tenth";
import { Sdgs } from "@/components/Sdgs";

export const metadata: Metadata = { title: "What we do", description: "Scholarships, competitions, teaching, donations and school projects, with follow-up throughout the year." };

const steps = [
  { t: "We choose a school", d: "Each edition centres on a school or community, and on what its students need." },
  { t: "We spend the day", d: "Competitions, panels, workshops and performances, with materials for students to take home." },
  { t: "We leave something behind", d: "Scholarships for students, and a project the whole school can use." },
  { t: "We keep in touch", d: "We follow up with the community through the year. For Ibadan, the plan is a full twelve months." },
];

export default function Work() {
  return (
    <>
      <section className="photo-lead">
        <img src="/images/host-1400.webp" srcSet="/images/host-800.webp 800w, /images/host-1400.webp 1400w, /images/host-2400.webp 2400w" sizes="(max-aspect-ratio: 3/2) 130vh, 100vw" fetchPriority="high" alt="A Move to Impact host dances in a school courtyard while students watch and cheer" />
        <div className="wrap"><h1 data-rise>One school at a time, and the whole school at once.</h1></div>
      </section>
      <section className="wrap section"><h2 data-rise className="measure">Five ways we help</h2><Programmes /></section>
      <Sdgs />
      <section className="band-deep">
        <div className="wrap section">
          <h2 data-rise className="measure">How an edition works</h2>
          <ol className="steps">{steps.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.d}</p></li>)}</ol>
        </div>
      </section>
      <section className="band-teal">
        <div className="wrap section split">
          <div>
            <h2 data-rise>A prize worth studying for</h2>
            <p>Spelling bee, debate, mathematics and essay winners take home cash. Here is the total prize money we have given out each year.</p>
          </div>
          <Prizes />
        </div>
      </section>
      <Tenth />
    </>
  );
}
