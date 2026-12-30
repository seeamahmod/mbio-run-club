import sizes from "./photo-sizes.json";

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default", query: "?url" });

export type PhotoName = keyof typeof sizes;

export function photo(name: PhotoName) {
  const [width, height] = sizes[name];
  const url = (suffix = "") => files[`../assets/img/${name}${suffix}.webp`];
  const steps = [640, 1280].filter((step) => url(`-${step}`)).map((step) => `${url(`-${step}`)} ${step}w`);
  return { src: url(), srcSet: [...steps, `${url()} ${width}w`].join(", "), width, height };
}

/** Photos whose subject sits away from the middle and would be cut by a narrow or low frame. */
export const focus: Partial<Record<PhotoName, string>> = {
  fast: "50% 4%",
  steady: "50% 4%",
  social: "50% 8%",
  first: "50% 14%",
  "captain-kamau": "50% 8%",
  "captain-chebet": "50% 10%",
  "captain-njoki": "62% 10%",
  "captain-kiprono": "50% 18%",
  chai: "50% 0%",
  city: "50% 24%",
  sunrise: "82% 50%",
  laces: "50% 90%",
  "red-track": "50% 100%",
  "white-shoes": "50% 100%",
  "high-five": "50% 0%",
  pair: "50% 20%",
  "women-dusk": "50% 12%",
  behind: "50% 14%",
  "track-dusk": "50% 0%",
  blade: "50% 20%",
  "park-man": "38% 50%",
};
