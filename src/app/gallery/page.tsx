import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { Tenth } from "@/components/Tenth";
import { full, pick, small } from "@/lib/gallery";

export const metadata: Metadata = { title: "Gallery", description: "Photos from Move to Impact editions and outreach in Lagos, Ibadan and Abeokuta." };

const lead = pick("e8-137", "e9-146", "abk-024");

export default function GalleryPage() {
  return (
    <>
      <section className="gal-lead band-orange">
        <div className="wrap">
          <h1 data-rise>Look who showed up.</h1>
          <p>Students, teachers, guests and volunteers, photographed on the days we spent together.</p>
        </div>
        <div className="gal-discs">
          {lead.map((p) => <img key={p.id} src={full(p)} srcSet={`${small(p)} 640w, ${full(p)} 1600w`} sizes="(max-width: 820px) 60vw, 34vw" alt={p.alt} />)}
        </div>
      </section>
      <div className="wrap section"><Gallery /></div>
      <Tenth />
    </>
  );
}
