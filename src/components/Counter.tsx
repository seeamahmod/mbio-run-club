import { MAX_COUNT } from "../lib/basket";
import { MinusIcon, PlusIcon } from "./icons";

type Props = { label: string; value: number; onChange: (value: number) => void };
const button = "grid size-11 place-items-center rounded-full transition-colors duration-300 hover:bg-fog disabled:opacity-35 disabled:hover:bg-transparent";

export const Counter = ({ label, value, onChange }: Props) => (
  <div role="group" aria-label={label} className="inline-flex h-13 shrink-0 items-center rounded-full border border-line bg-white px-1">
    <button type="button" aria-label="One less" disabled={value <= 1} onClick={() => onChange(value - 1)} className={button}>
      <MinusIcon size={16} />
    </button>
    <output aria-live="polite" className="w-8 text-center font-semibold tabular-nums">
      {value}
    </output>
    <button type="button" aria-label="One more" disabled={value >= MAX_COUNT} onClick={() => onChange(value + 1)} className={button}>
      <PlusIcon size={16} />
    </button>
  </div>
);
