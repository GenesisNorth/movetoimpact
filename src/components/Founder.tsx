import { Link } from "@/components/Link";
import { founder } from "@/lib/site";

/** The founder. The full version carries the whole bio; the short one links to it. */
export function Founder({ full = false }: { full?: boolean }) {
  const { image } = founder;
  return (
    <section id="founder" className={`founder wrap section${full ? " founder-full" : ""}`}>
      <figure className="founder-pic">
        <div className="founder-arch" data-open>
          <img src={image.src} srcSet={`${image.small} 640w, ${image.src} 928w`} sizes="(max-width: 820px) 90vw, 40vw" alt={image.alt} loading="lazy" />
        </div>
        <span className="founder-dot" aria-hidden />
      </figure>
      <div className="founder-text">
        <p className="meta">{founder.role}</p>
        <h2 data-rise>{founder.name}</h2>
        <p className="founder-intro">{founder.intro}</p>
        {full
          ? founder.bio.map((b) => <p key={b}>{b}</p>)
          : <>
              <p>{founder.bio[0]}</p>
              <Link className="more" href="/story/#founder">Read his story</Link>
            </>}
      </div>
    </section>
  );
}
