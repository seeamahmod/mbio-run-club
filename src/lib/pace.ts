import { groups } from "../data/groups";

/** "24:30" or "1:02:10" to seconds. Anything else is null. */
export function parseTime(text: string): number | null {
  const parts = text.trim().split(/[:.]/);
  if (parts.length < 2 || parts.length > 3 || parts.some((p) => !/^\d{1,2}$/.test(p))) return null;
  const [s, m, h = 0] = parts.map(Number).reverse();
  if (s > 59 || (parts.length === 3 && m > 59)) return null;
  return h * 3600 + m * 60 + s;
}

export function clock(seconds: number) {
  const s = Math.round(seconds);
  const h = Math.floor(s / 3600);
  const mm = String(Math.floor((s % 3600) / 60)).padStart(h ? 2 : 1, "0");
  return `${h ? `${h}:` : ""}${mm}:${String(s % 60).padStart(2, "0")}`;
}

/** Riegel's formula: a time over one distance says roughly what is possible over another. */
const predict = (seconds: number, from: number, to: number) => seconds * (to / from) ** 1.06;

/** Group runs are talking pace. We add 18 percent to the 10K pace, a rule of thumb and nothing more. */
export const EASY = 1.18;

export function findGroup(distance: 5 | 10, seconds: number) {
  const tenK = predict(seconds, distance, 10);
  const racePace = tenK / 10;
  const easyPace = racePace * EASY;
  // The quickest group that is not quicker than the runner's own easy pace. Everyone else starts with First 5K.
  const group = groups.find((g) => g.seconds >= easyPace - 5) ?? groups[groups.length - 1];
  return { tenK, racePace, easyPace, group };
}

/** Is this time possible for a person on foot? Slower than a walk or quicker than a world record is a typing mistake. */
export const believable = (distance: 5 | 10, seconds: number) => seconds / distance >= 150 && seconds / distance <= 900;
