import data from "./photos.json";

export type Photo = { id: string; w: number; h: number; alt: string; src?: string };
const photos = data as Record<"e9" | "abk" | "e8" | "early", Photo[]>;

/** Photos from the Drive come in two sizes; the older ones have a single file. */
export const full = (p: Photo) => p.src ?? `/images/gallery/${p.id}-1600.webp`;
export const small = (p: Photo) => p.src ?? `/images/gallery/${p.id}-640.webp`;
export const srcSet = (p: Photo) => (p.src ? undefined : `${small(p)} 640w, ${full(p)} 1600w`);

/** Look up photos by id, for use elsewhere on the site. */
export const pick = (...ids: string[]) =>
  ids.map((id) => Object.values(photos).flat().find((p) => p.id === id)!);

export const albums = [
  { id: "abeokuta", tab: "Abeokuta 2026", title: "New sandals in Abeokuta", when: "9 October 2026, Baptist Girls College, Idi-Aba", photos: photos.abk },
  { id: "ninth", tab: "9th edition", title: "Building Tomorrow, Today", when: "15 May 2026, Jericho High School, Ibadan", photos: photos.e9 },
  { id: "eighth", tab: "8th edition", title: "Be The Change", when: "7 May 2025, Surulere, Lagos", photos: photos.e8 },
  { id: "earlier", tab: "Earlier", title: "Earlier editions", when: "From our first years", photos: photos.early },
];
