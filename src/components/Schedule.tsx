import { useState } from "react";
import { week } from "../data/runs";
import { RunRow } from "./RunRow";

type Slot = 1 | 2;
const tabs: { slot: Slot; label: string }[] = [
  { slot: 1, label: "This week" },
  { slot: 2, label: "Next week" },
];

export function useWeek() {
  const [slot, setSlot] = useState<Slot>(1);
  return { slot, setSlot };
}

export const WeekTabs = ({ slot, setSlot }: ReturnType<typeof useWeek>) => (
  <div role="group" aria-label="Choose the week" className="flex gap-1 self-start rounded-full bg-white p-1">
    {tabs.map((t) => (
      <button
        key={t.slot}
        type="button"
        aria-pressed={slot === t.slot}
        onClick={() => setSlot(t.slot)}
        className={`t-small h-11 rounded-full px-5 font-medium transition-colors duration-300 ${slot === t.slot ? "bg-ink text-white" : "hover:bg-fog"}`}
      >
        {t.label}
      </button>
    ))}
  </div>
);

export const Schedule = ({ slot }: { slot: Slot }) => (
  <ul key={slot} aria-live="polite" className={`flex flex-col gap-2 ${slot === 2 ? "panel-in" : ""}`} data-stagger={slot === 1 ? "" : undefined}>
    {week(slot).map((run) => (
      <li key={run.slug}>
        <RunRow run={run} />
      </li>
    ))}
  </ul>
);
