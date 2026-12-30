import { Chip } from "./ui";

const stats = [
  { value: "12.1 km", label: "distance" },
  { value: "1:06:24", label: "time" },
  { value: "5:29", label: "avg /km" },
  { value: "#7", label: "in group" },
];

const splits = [
  { label: "Km 1 to 4", pace: "5:41", width: "62.2%", tone: "bg-blue" },
  { label: "Km 5 to 8", pace: "5:30", width: "73.2%", tone: "bg-blue" },
  { label: "Km 9 to 12", pace: "5:16", width: "86.4%", tone: "bg-orange" },
];

/** The app's screen after a run: route, numbers and splits. */
export const RunSummary = () => (
  <div className="flex w-full max-w-[560px] flex-col gap-6 rounded-panel bg-white p-5 text-ink shadow-[0_24px_60px_rgb(13_15_26/0.1)] sm:p-7">
    <div className="flex items-center justify-between gap-4">
      <div className="flex flex-col gap-0.5">
        <p className="t-small font-medium text-slate">Karura long run · Sat 06:02</p>
        <p className="t-title">Nice run, Amani.</p>
      </div>
      <Chip className="bg-ember text-white">PB</Chip>
    </div>
    <div className="rounded-item bg-fog px-[22px] py-5">
      <svg viewBox="0 0 460 160" className="block w-full" role="img" aria-label="Line of the route, from the start in blue to the finish in orange">
        <path data-draw="" d="M10 140C60 136 80 90 130 84C180 78 200 120 250 110C300 100 290 50 340 36C390 22 420 30 450 14" fill="none" stroke="var(--color-blue)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="10" cy="140" r="6" fill="var(--color-blue)" />
        <circle cx="450" cy="14" r="6" fill="var(--color-orange)" />
      </svg>
    </div>
    <dl className="flex justify-between gap-3">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse gap-0.5">
          <dt className="t-tiny text-slate">{s.label}</dt>
          <dd className="text-[18px] leading-[1.24] font-semibold tracking-[-0.01em] sm:text-[22px]">{s.value}</dd>
        </div>
      ))}
    </dl>
    <ul data-grow="x" className="flex flex-col gap-2.5">
      {splits.map((s) => (
        <li key={s.label} className="t-small flex items-center gap-4">
          <span className="w-20 shrink-0 text-slate sm:w-24">{s.label}</span>
          <span aria-hidden="true" className="h-2.5 grow overflow-hidden rounded-full bg-fog">
            <span data-bar className={`block h-full rounded-full ${s.tone}`} style={{ width: s.width }} />
          </span>
          <span className="font-semibold">{s.pace}</span>
        </li>
      ))}
    </ul>
  </div>
);
