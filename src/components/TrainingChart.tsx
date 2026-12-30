import { useEffect, useRef, useState } from "react";
import { change, changeText, nextRun, total, weeks } from "../data/training";
import { prefersReducedMotion } from "../lib/motion";
import { ArrowLeftIcon, ArrowRightIcon, PulseIcon } from "./icons";
import { Chip, Circle } from "./ui";

const step = "-my-px grid size-11 place-items-center rounded-full border border-edge transition-colors duration-300 hover:border-ash disabled:opacity-35 disabled:hover:border-edge";

/** Weekly kilometres of the twelve week plan. Any week can be chosen by mouse, touch, arrow keys or the two buttons. */
export function TrainingChart() {
  const [n, setN] = useState(9);
  const rail = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const w = weeks[n - 1];
  const up = (change(w) ?? 0) >= 0;
  const next = nextRun(w);

  // Keeps the chosen bar in view when the chart is wider than its card. The first time only if it would be hidden.
  useEffect(() => {
    const el = rail.current!;
    const bar = el.children[n - 1] as HTMLElement;
    const hidden = bar.offsetLeft + bar.offsetWidth > el.clientWidth + el.scrollLeft + 1;
    if (!moved.current) {
      if (hidden) el.scrollLeft = bar.offsetLeft + bar.offsetWidth - el.clientWidth;
      return;
    }
    const left = bar.offsetLeft - (el.clientWidth - bar.offsetWidth) / 2;
    el.scrollTo({ left, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [n]);

  const choose = (week: number) => {
    moved.current = true;
    setN(week);
  };

  return (
    <div className="flex w-full flex-col gap-7 rounded-card border border-edge bg-panel p-5 sm:px-8 sm:py-7">
      <div className="flex min-h-[53px] justify-between gap-x-4 gap-y-3 max-sm:flex-col max-sm:items-start sm:items-center" aria-live="polite">
        <div className="flex flex-col gap-0.5">
          <p className="t-small font-medium text-ash">Half marathon plan · week {n} of 12</p>
          <p className="t-title max-sm:text-[24px]">{total(w)} km this week</p>
        </div>
        <Chip className={up ? "bg-moss text-mint" : "bg-edge text-white"}>{changeText(w)}</Chip>
      </div>
      <div ref={rail} role="radiogroup" aria-label="Choose a week of the plan" data-grow="y" data-lenis-prevent-touch className="rail relative h-[209px] snap-none items-end gap-3 sm:gap-4">
        {weeks.map((week) => {
          const on = week.n === n;
          return (
            <label key={week.n} className="group/bar relative flex h-full w-[calc((100%-6*12px)/7)] cursor-pointer flex-col items-center justify-end gap-2 sm:w-[calc((100%-8*16px)/9)]">
              <input type="radio" name="plan-week" value={week.n} checked={on} onChange={() => choose(week.n)} aria-label={`Week ${week.n}, ${total(week)} km`} className="peer absolute inset-0 size-full cursor-pointer opacity-0" />
              <span
                data-bar
                style={{ height: week.bar }}
                className={`w-full rounded-lg transition-colors duration-300 peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-white ${on ? "bg-blue" : "bg-bar group-hover/bar:bg-[#4a5262]"}`}
              />
              <span className={`t-tiny ${on ? "text-white" : "text-ash"}`}>W{week.n}</span>
            </label>
          );
        })}
      </div>
      <div className="flex items-center gap-3 border-t border-edge pt-5">
        <Circle className="size-9 bg-blue text-white max-sm:hidden">
          <PulseIcon size={16} />
        </Circle>
        <p className="min-w-0 grow">
          <span className="block leading-[1.4] font-semibold">{next.title}</span>
          <span className="t-small block text-ash">{next.text}</span>
        </p>
        <div className="flex shrink-0 gap-1.5">
          <button type="button" aria-label="One week back in the plan" disabled={n === 1} onClick={() => choose(n - 1)} className={step}>
            <ArrowLeftIcon size={16} />
          </button>
          <button type="button" aria-label="One week on in the plan" disabled={n === 12} onClick={() => choose(n + 1)} className={step}>
            <ArrowRightIcon size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
