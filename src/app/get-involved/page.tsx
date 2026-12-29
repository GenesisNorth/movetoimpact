import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { Give } from "@/components/Give";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = { title: "Get involved", description: "Give, volunteer, partner or put a school forward for Move to Impact's tenth edition." };

export default function GetInvolved() {
  return (
    <>
      <section className="photo-lead photo-lead-bags">
        <img src="/images/bags-1400.webp" srcSet="/images/bags-800.webp 800w, /images/bags-1400.webp 1400w, /images/bags-2400.webp 2400w" sizes="(max-aspect-ratio: 3/2) 130vh, 100vw" fetchPriority="high" alt="Yellow Move to Impact gift bags lined up against a green wall" />
        <div className="wrap"><h1 data-rise>Help us fill the next row of bags.</h1></div>
      </section>
      <section className="wrap section" id="give">
        <h2 data-rise className="measure">See what your gift does</h2>
        <Give />
      </section>
      <section className="team-photo">
        <img src="/images/gallery/e9-202-1600.webp" srcSet="/images/gallery/e9-202-640.webp 640w, /images/gallery/e9-202-1600.webp 1600w" sizes="100vw" alt="Move to Impact volunteers pose together with arms wide open" loading="lazy" />
        <div className="wrap"><h2 data-rise>Every edition runs on volunteers. There is room for you.</h2></div>
      </section>
      <section className="band-teal" id="contact">
        <div className="wrap section split">
          <div>
            <h2 data-rise>Give your time, your stage or your school.</h2>
            <p>We need volunteers, speakers, sponsors and schools. Write to us here, email us, or call and speak to the team.</p>
            <ul className="lines">
              {site.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`}>{p.label}</a></li>)}
              <li><a href={whatsappLink("Hello Move to Impact")} target="_blank" rel="noreferrer">WhatsApp 0705 698 1398</a></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={site.instagram.url} target="_blank" rel="noreferrer">{site.instagram.handle}</a></li>
              <li><a href={site.youtube.url} target="_blank" rel="noreferrer">YouTube</a></li>
            </ul>
          </div>
          <Contact />
        </div>
      </section>
    </>
  );
}
