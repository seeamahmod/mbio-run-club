export type Week = {
  n: number;
  /** Kilometres on Tuesday, Thursday, Saturday and Sunday */
  days: [number, number, number, number];
  /** Height of the bar in the home page chart, in px */
  bar: number;
  title: string;
  tuesday: string;
  thursday: string;
  note: string;
};

/** The twelve week plan. The totals are always counted from the four days, so chart, table and text agree. */
export const weeks: Week[] = [
  { n: 1, days: [5, 4, 6, 3], bar: 80, title: "Show up", tuesday: "5 km easy with 4 relaxed strides", thursday: "4 km easy, any flat road", note: "The only goal is four runs. Slow is correct." },
  { n: 2, days: [5, 5, 8, 4], bar: 96, title: "Find your people", tuesday: "6 × 200 m on the track, walk back", thursday: "5 km with 3 short hills", note: "Try two pace groups on Saturday. Choose the one where you can still talk." },
  { n: 3, days: [5, 5, 6, 4], bar: 88, title: "Take a breath", tuesday: "5 km easy", thursday: "5 km easy, soft ground", note: "A lighter week. It feels lazy and it is how legs get stronger." },
  { n: 4, days: [6, 6, 10, 4], bar: 114, title: "First time trial", tuesday: "3 km time trial, the rest easy", thursday: "6 km with 4 hill climbs", note: "Double figures on Saturday. Tell everyone at work." },
  { n: 5, days: [6.5, 7, 12, 5], bar: 132, title: "Learn to be steady", tuesday: "6 × 400 m, 90 seconds jog between", thursday: "7 km with 15 minutes brisk", note: "Eat before long runs from now on. Mandazi counts, the day before." },
  { n: 6, days: [6.5, 7, 10, 5], bar: 124, title: "Half way", tuesday: "6.5 km easy with 4 strides", thursday: "7 km rolling hills, no watch", note: "Lighter again. Good week to wash the shoes." },
  { n: 7, days: [7.5, 8, 14, 5], bar: 150, title: "The long road", tuesday: "8 × 400 m, 90 seconds jog between", thursday: "8 km with 2 × 10 minutes brisk", note: "Fourteen kilometres is where stories start." },
  { n: 8, days: [8, 8, 16, 6], bar: 168, title: "Second time trial", tuesday: "3 km time trial, the rest easy", thursday: "8 km with 6 hill climbs", note: "Compare with week 4. Be kind to both runners." },
  { n: 9, days: [9, 9.5, 18, 6], bar: 184, title: "The big one", tuesday: "5 × 1 km at 10K effort, 2 minutes jog", thursday: "9.5 km with 20 minutes brisk", note: "The highest week of the plan. Sleep more, argue less." },
  { n: 10, days: [9, 8, 17, 6], bar: 173, title: "Dress rehearsal", tuesday: "4 × 1 km at 10K effort", thursday: "8 km easy", note: "Wear on Saturday what you will wear on race day. All of it." },
  { n: 11, days: [8, 6, 12, 4], bar: 130, title: "Put your feet up", tuesday: "8 km with 3 × 5 minutes brisk", thursday: "6 km easy", note: "Taper. You will feel sluggish and suspicious. Everyone does." },
  { n: 12, days: [5, 5, 0, 21.1], bar: 135, title: "Race week", tuesday: "5 km easy with 4 strides", thursday: "5 km very easy", note: "Saturday is for lying down. Sunday is 21.1 km, and we will be on the corner shouting." },
];

export const total = (w: Week) => Math.round(w.days.reduce((a, b) => a + b, 0) * 10) / 10;

/** Change against the week before, in whole percent. */
export function change(w: Week) {
  const before = weeks[w.n - 2];
  return before ? Math.round((total(w) / total(before) - 1) * 100) : null;
}

export function changeText(w: Week) {
  const c = change(w);
  if (c === null) return "Starting point";
  return `${c > 0 ? "+" : ""}${c}% vs last week`;
}

export const nextRun = (w: Week) =>
  w.n === 12
    ? { title: "Next: Sunday 21.1 km, race day", text: "With the Social group, your own pace, our noise" }
    : { title: `Next: Saturday ${w.days[2]} km at 5:40`, text: "With the Social group, Karura gate 06:00" };

export const planRules = [
  { title: "Four runs, three easy", text: "One day a week is hard, sometimes one and a half. If every run is hard, the plan is on fire." },
  { title: "Slow on Saturday", text: "The long run is at talking pace. At Nairobi's height, about 1,795 metres, that is slower than any calculator from the coast will tell you." },
  { title: "Two missed runs are nothing", text: "Carry on where the calendar is. Do not run Tuesday, Thursday and Saturday all on Sunday. People have tried." },
  { title: "Pain is information", text: "Tired legs are normal. Sharp pain, chest pain or dizziness is not: stop and see a doctor before the next run." },
];

export const planStart = [
  "You can run or run-walk 5 km without stopping for the day afterwards",
  "You have been running two or three times a week for a month or so",
  "You have shoes that have never hurt you",
  "If you have a health condition or have not moved for years, you have asked a doctor first",
];

export const stats = [
  { value: "2,400", label: "members" },
  { value: "186k", label: "km run in 2026" },
  { value: "34", label: "half marathon finishers in Nov" },
] as const;
