import data from "./photos.json";

export type Photo = { id: string; w: number; h: number; alt: string; src?: string;
  /** One clear subject, so it can sit in a round tile. */
  solo?: boolean;
  /** Where the subject sits across the photo, used when a tile crops it. */
  x?: string };
const photos = data as Record<"b2s" | "e9" | "abk" | "e8" | "e7" | "early", Photo[]>;

/** Photos from the Drive come in two sizes; the older ones have a single file. */
export const full = (p: Photo) => p.src ?? `/images/gallery/${p.id}-1600.webp`;
export const small = (p: Photo) => p.src ?? `/images/gallery/${p.id}-640.webp`;
export const srcSet = (p: Photo) => (p.src ? undefined : `${small(p)} 640w, ${full(p)} 1600w`);

export const thumb = (p: Photo) => `/images/gallery/${p.id}-thumb.webp`;

/** Look up photos by id, for use elsewhere on the site. */
export const pick = (...ids: string[]) =>
  ids.map((id) => Object.values(photos).flat().find((p) => p.id === id)!);

export const albums = [
  { id: "back2school", tab: "Back2School", title: "Back to school, in new shoes", when: "New school shoes, fitted pair by pair for each student", photos: photos.b2s },
  { id: "abeokuta", tab: "Abeokuta 2026", title: "New sandals in Abeokuta", when: "9 October 2026, Baptist Girls College, Idi-Aba", photos: photos.abk },
  { id: "ninth", tab: "9th edition", title: "Building Tomorrow, Today", when: "15 May 2026, Jericho High School, Ibadan", photos: photos.e9 },
  { id: "eighth", tab: "8th edition", title: "Be The Change", when: "7 May 2025, Surulere, Lagos", photos: photos.e8 },
  { id: "seventh", tab: "7th edition", title: "Your Dreams Are Valid", when: "30 April 2024, Surulere Girls Secondary School, Lagos", photos: photos.e7 },
  { id: "earlier", tab: "Earlier", title: "Where it began", when: "Our first outreaches, and Ajegunle in April 2021", photos: photos.early },
];

export type Shape = "big" | "wide" | "square" | "disc" | "full";

// Each block fills whole rows of the four-column mosaic, and of the two-column one on phones.
const blocks: Shape[][] = [
  ["big", "wide", "disc", "square"],
  ["square", "disc", "wide"],
  ["wide", "big", "square", "disc"],
  ["wide", "disc", "square"],
];
const endings: Record<number, Shape[]> = { 1: ["full"], 2: ["wide", "wide"], 3: ["wide", "square", "disc"] };

/** Arrange an album into the mosaic with no gaps, matching photos to the tiles that suit them. */
export function compose(photos: Photo[]): { photo: Photo; shape: Shape }[] {
  const left = [...photos];
  const out: { photo: Photo; shape: Shape }[] = [];
  for (let b = 0; left.length; b++) {
    const block = blocks[b % blocks.length];
    for (const shape of left.length >= block.length ? block : endings[left.length]) {
      const wants = (p: Photo) => (shape === "disc" ? !!p.solo : shape === "wide" || shape === "full" ? !p.solo : true);
      out.push({ photo: left.splice(Math.max(0, left.findIndex(wants)), 1)[0], shape });
    }
  }
  return out;
}
