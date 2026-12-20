import { small, srcSet, type Photo } from "@/lib/gallery";
import { Link } from "./Link";

/** A single row of photos that leads into one of the gallery albums. */
export function Strip({ photos, album, label }: { photos: Photo[]; album: string; label: string }) {
  return (
    <div className="strip">
      <div className="rows">
        {photos.map((p) => (
          <div key={p.id} className="shot" style={{ "--r": (p.w / p.h).toFixed(3) } as React.CSSProperties}>
            <img src={small(p)} srcSet={srcSet(p)} sizes="(max-width: 600px) 100vw, 34vw" width={p.w} height={p.h} alt={p.alt} loading="lazy" />
          </div>
        ))}
      </div>
      <Link className="more" href={`/gallery/#${album}`}>{label}</Link>
    </div>
  );
}
