import { sdgs } from "@/lib/site";

/** The Sustainable Development Goals we contribute to. Quality Education leads; the rest follow. */
export function Sdgs() {
  return (
    <section className="wrap section sdg-wrap" aria-labelledby="sdg-h">
      <div className="sdg-head">
        <p className="meta">The Global Goals</p>
        <h2 data-rise id="sdg-h">Our work contributes to five of the UN Sustainable Development Goals.</h2>
      </div>
      <ul className="sdgs">
        {sdgs.map((g, i) => (
          <li key={g.n} className={i === 0 ? "sdg sdg-lead" : "sdg"} style={{ "--c": g.colour } as React.CSSProperties}>
            <div className="sdg-badge">
              <span className="sdg-n">{g.n}</span>
              <span className="sdg-t">{g.title}</span>
            </div>
            <p>{g.text}</p>
          </li>
        ))}
      </ul>
      <p className="small sdg-note">The 17 Sustainable Development Goals were adopted by every UN member state in 2015. Move to Impact is not affiliated with or endorsed by the United Nations.</p>
    </section>
  );
}
