"use client";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { albums, compose, full, small, srcSet, thumb } from "@/lib/gallery";

const composed = albums.map((a) => ({ ...a, tiles: compose(a.photos) }));
const total = albums.reduce((n, a) => n + a.photos.length, 0);
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;

/** Albums laid out as a mosaic, with a switcher and a full-screen viewer. */
export function Gallery() {
  const [tab, setTab] = useState("all");
  const [at, setAt] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLDivElement>(null);
  const touch = useRef(0);

  const shown = useMemo(() => composed.filter((a) => tab === "all" || a.id === tab), [tab]);
  const list = useMemo(() => shown.flatMap((a) => a.tiles.map((t) => t.photo)), [shown]);
  const n = list.length;
  const open = at !== null;
  const step = useCallback((d: number) => setAt((i) => (i === null ? i : (i + d + n) % n)), [n]);
  const tileOf = (i: number) => root.current!.querySelector<HTMLElement>(`[data-photo="${list[i].id}"]`);

  // Story pages link here with the album in the address, such as /gallery/#ninth.
  useEffect(() => {
    const read = () => { const h = location.hash.slice(1); if (albums.some((a) => a.id === h)) { setAt(null); setTab(h); } };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);

  const choose = (id: string) => {
    setTab(id);
    history.replaceState(history.state, "", id === "all" ? location.pathname : `#${id}`);
    const top = root.current!.getBoundingClientRect().top;
    if (top < 0) scrollTo({ top: scrollY + top - 90, behavior: "instant" });
  };

  // The tile itself grows into the viewer, and shrinks back, in browsers that can do it.
  const show = (i: number) => {
    const tile = tileOf(i);
    if (!document.startViewTransition || calm() || !tile) return setAt(i);
    tile.style.viewTransitionName = "photo";
    document.startViewTransition(() => { tile.style.viewTransitionName = ""; flushSync(() => setAt(i)); });
  };
  const hide = () => {
    if (at === null) return;
    const tile = tileOf(at);
    if (!document.startViewTransition || calm() || !tile) return setAt(null);
    const t = document.startViewTransition(() => {
      flushSync(() => setAt(null));
      tile.scrollIntoView({ block: "nearest", behavior: "instant" });
      tile.style.viewTransitionName = "photo";
    });
    t.finished.finally(() => { tile.style.viewTransitionName = ""; });
  };

  useIsoLayout(() => {
    const d = dialog.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.classList.toggle("menu-lock", open);
    return () => document.documentElement.classList.remove("menu-lock");
  }, [open]);

  useEffect(() => {
    if (at === null) return;
    // Have the neighbouring photos ready, and keep the film strip centred.
    [1, -1].forEach((d) => { new Image().src = full(list[(at + d + n) % n]); });
    const strip = film.current!, cell = strip.children[at] as HTMLElement;
    strip.scrollTo({ left: cell.offsetLeft - strip.clientWidth / 2 + cell.offsetWidth / 2, behavior: calm() ? "instant" : "smooth" });
  }, [at, list, n]);

  const photo = open ? list[at] : null;
  let index = -1;
  return (
    <div className="gal" ref={root}>
      <div className="gal-tabs" role="group" aria-label="Choose an album">
        {[{ id: "all", tab: "All", photos: { length: total } }, ...albums].map((a) => (
          <button key={a.id} type="button" aria-pressed={tab === a.id} onClick={() => choose(a.id)}>{a.tab}<span>{a.photos.length}</span></button>
        ))}
      </div>
      {shown.map((a) => (
        <section key={`${tab}-${a.id}`} className="album" aria-labelledby={`album-${a.id}`}>
          <header><h2 id={`album-${a.id}`}>{a.title}</h2><p className="meta">{a.when}</p></header>
          <div className="mosaic">
            {a.tiles.map(({ photo: p, shape }) => {
              const i = ++index;
              const half = shape !== "square" && shape !== "disc";
              return (
                <button key={p.id} type="button" data-photo={p.id} className={`tile tile-${shape}`} style={{ backgroundImage: `url(${thumb(p)})` }} onClick={() => show(i)} aria-label={`Open photo: ${p.alt}`}>
                  <img src={small(p)} srcSet={srcSet(p)} sizes={half ? "(max-width: 820px) 100vw, 60vw" : "(max-width: 820px) 70vw, 36vw"} alt="" loading="lazy" decoding="async" style={p.x && shape !== "wide" ? { objectPosition: `${p.x} 50%` } : undefined} />
                  <span className="tile-cap" aria-hidden="true">{p.alt}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
      <dialog ref={dialog} className="viewer" aria-label="Photo viewer" data-lenis-prevent
        onCancel={(e) => { e.preventDefault(); hide(); }} onClose={() => setAt(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        {photo && (
          <>
            <img className="viewer-glow" src={thumb(photo)} alt="" />
            <div className="viewer-top">
              <span>{at! + 1} / {n}</span>
              <button type="button" className="round" aria-label="Close" onClick={hide}><Icon d="M6 6l12 12M18 6L6 18" /></button>
            </div>
            <div className="viewer-stage" onClick={(e) => { if (e.target === e.currentTarget) hide(); }}
              onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
              onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); }}>
              <div className="viewer-photo" style={{ "--r": photo.w / photo.h, backgroundImage: `url(${small(photo)})` } as React.CSSProperties}>
                <img key={photo.id} src={full(photo)} alt={photo.alt} />
              </div>
            </div>
            <button type="button" className="round viewer-prev" aria-label="Previous photo" onClick={() => step(-1)}><Icon d="M14.5 5l-7 7 7 7" /></button>
            <button type="button" className="round viewer-next" aria-label="Next photo" onClick={() => step(1)}><Icon d="M9.5 5l7 7-7 7" /></button>
            <div className="viewer-foot">
              <p aria-live="polite">{photo.alt}</p>
              <div className="film" ref={film}>
                {list.map((p, i) => (
                  <button key={p.id} type="button" aria-label={`Photo ${i + 1}`} aria-current={i === at} onClick={() => setAt(i)}><img src={thumb(p)} width="58" height="58" alt="" loading="lazy" /></button>
                ))}
              </div>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
