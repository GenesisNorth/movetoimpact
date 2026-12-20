"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { albums, full, small, srcSet, type Photo } from "@/lib/gallery";

/** Albums of uncropped photos with a filter and a full-screen viewer. */
export function Gallery() {
  const [tab, setTab] = useState("all");
  const [at, setAt] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);

  const shown = albums.filter((a) => tab === "all" || a.id === tab);
  const list: Photo[] = shown.flatMap((a) => a.photos);
  const n = list.length;
  const step = useCallback((d: number) => setAt((i) => (i === null ? i : (i + d + n) % n)), [n]);

  // Story pages link here with the album in the address, such as /gallery/#ninth.
  useEffect(() => {
    const read = () => { const h = location.hash.slice(1); if (albums.some((a) => a.id === h)) setTab(h); };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);

  const open = at !== null;
  useEffect(() => {
    const d = dialog.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.classList.toggle("menu-lock", open);
    return () => document.documentElement.classList.remove("menu-lock");
  }, [open]);

  // Have the neighbouring photos ready before they are asked for.
  useEffect(() => {
    if (at === null) return;
    [1, -1].forEach((d) => { new Image().src = full(list[(at + d + n) % n]); });
  }, [at, list, n]);

  const photo = open ? list[at] : null;
  let index = -1;
  return (
    <>
      <div className="chips gal-tabs" role="group" aria-label="Choose an album">
        {[{ id: "all", tab: "All photos" }, ...albums].map((a) => (
          <button key={a.id} type="button" aria-pressed={tab === a.id} onClick={() => setTab(a.id)}>{a.tab}</button>
        ))}
      </div>
      {shown.map((a) => (
        <section key={`${tab}-${a.id}`} className="album" aria-labelledby={`album-${a.id}`}>
          <header><h2 id={`album-${a.id}`}>{a.title}</h2><p className="meta">{a.when}</p></header>
          <div className="rows">
            {a.photos.map((p) => {
              const i = ++index;
              return (
                <button key={p.id} type="button" className="shot" style={{ "--r": (p.w / p.h).toFixed(3) } as React.CSSProperties} onClick={() => setAt(i)} aria-label={`Open photo: ${p.alt}`}>
                  <img src={small(p)} srcSet={srcSet(p)} sizes="(max-width: 600px) 100vw, 34vw" width={p.w} height={p.h} alt="" loading="lazy" decoding="async" />
                </button>
              );
            })}
          </div>
        </section>
      ))}
      <dialog ref={dialog} className="viewer" aria-label="Photo viewer" data-lenis-prevent onClose={() => setAt(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        onClick={(e) => { if (e.target === e.currentTarget || (e.target as HTMLElement).tagName === "FIGURE") setAt(null); }}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); }}>
        {photo && (
          <>
            <figure>
              <img key={photo.id} src={full(photo)} width={photo.w} height={photo.h} alt={photo.alt} style={{ backgroundImage: `url(${small(photo)})` }} />
            </figure>
            <div className="viewer-bar">
              <p aria-live="polite">{photo.alt}</p>
              <span>{at! + 1} of {n}</span>
              <button type="button" onClick={() => step(-1)}>Previous</button>
              <button type="button" onClick={() => step(1)}>Next</button>
              <button type="button" onClick={() => setAt(null)}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
