import { Link } from "@/components/Link";
import { Hero } from "@/components/Hero";
import { Circle } from "@/components/Circle";
import { Programmes } from "@/components/Programmes";
import { Prizes } from "@/components/Prizes";
import { Reel } from "@/components/Reel";
import { Tenth } from "@/components/Tenth";
import { Impact } from "@/components/Impact";
import { Founder } from "@/components/Founder";
import { Sdgs } from "@/components/Sdgs";
import { Testimonial } from "@/components/Testimonial";
import { Partners } from "@/components/Partners";
import { christmas } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="creed wrap">
        <h2 data-rise>We believe impact should start early, in the minds of the next generation, and it should last.</h2>
        <div>
          <p>Move to Impact is committed to giving back to communities that are often overlooked. But our work goes beyond giving out essential items. We believe in building lasting relationships and staying connected with the communities we serve throughout the year.</p>
          <p>That is why our first four editions were dedicated to one community, building trust and making an impact that goes beyond a single visit.</p>
          <Link className="more" href="/story/">Read the full story</Link>
        </div>
      </section>
      <Impact />
      <Sdgs />
      <Circle />
      <section className="wrap section">
        <h2 data-rise className="measure">What we bring to a school</h2>
        <Programmes />
        <Link className="more" href="/work/">More about our work</Link>
      </section>
      <section className="band-teal">
        <div className="wrap section split">
          <div>
            <h2 data-rise>Since 2023, we have given ₦3,750,000 in prizes.</h2>
            <p>Every winner of our academic competitions takes home cash. Here is the total we gave out in prizes each year, shared among the winners.</p>
          </div>
          <Prizes />
        </div>
      </section>
      <section className="band-orange">
        <div className="wrap section">
          <h2 data-rise className="measure">Each December since 2023, we turn up unannounced.</h2>
          <div className="xmas">
            {christmas.map((c) => (
              <div key={c.when}><p className="xmas-n">{c.figure}</p><h3>{c.unit}</h3><p>{c.text}</p><p className="meta">{c.when}</p></div>
            ))}
          </div>
        </div>
      </section>
      <Testimonial />
      <Reel />
      <Founder />
      <Partners />
      <Tenth />
    </>
  );
}
