import { useId, useState } from "react";
import type { Question } from "../data/faq";
import { MinusIcon, PlusIcon } from "./icons";

/** Questions that open one at a time. */
export function Accordion({ items, first = 0, tone = "bg-fog", heading: Heading = "h3" }: { items: readonly Question[]; first?: number; tone?: "bg-fog" | "bg-white"; heading?: "h2" | "h3" }) {
  const id = useId();
  const [open, setOpen] = useState(first);
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <li key={item.q} className={`rounded-item ${tone}`}>
            <Heading>
              <button type="button" id={`${id}-q${i}`} aria-expanded={on} aria-controls={`${id}-a${i}`} onClick={() => setOpen(on ? -1 : i)} className={`t-label flex w-full items-center justify-between gap-6 rounded-item px-5 pt-6 text-left transition-[padding] duration-500 ease-out-soft sm:px-7 ${on ? "pb-3" : "pb-6"}`}>
                {item.q}
                <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${on ? "bg-blue text-white" : tone === "bg-fog" ? "bg-white" : "bg-fog"}`}>{on ? <MinusIcon size={16} /> : <PlusIcon size={16} />}</span>
              </button>
            </Heading>
            <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} inert={!on} className={`grid transition-[grid-template-rows] duration-500 ease-out-soft ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="px-5 pb-6 text-slate sm:px-7">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
