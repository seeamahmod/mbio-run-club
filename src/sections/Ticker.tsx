const runs = ["Tue 18:30 · Track at Nyayo", "Thu 06:00 · Ngong Road hills", "Sat 06:00 · Karura long run", "Sun 07:00 · Recovery jog"];

/** Four sets of the same line move by one set, so the band has no visible seam. Hovering stops it. */
export const Ticker = () => (
  <section data-section="03" aria-label="Runs this week" className="ticker-wrap overflow-hidden bg-ink py-6 text-white">
    <div className="ticker flex w-max">
      {[0, 1, 2, 3].map((set) => (
        <ul key={set} aria-hidden={set > 0 || undefined} className="flex shrink-0 items-center text-[20px] leading-[1.4] font-medium tracking-[-0.01em] whitespace-nowrap">
          {runs.map((run, i) => (
            <li key={run} className="flex items-center">
              {run}
              <span className={`mx-10 size-2 rounded-full bg-orange ${i === runs.length - 1 ? "motion-reduce:hidden" : ""}`} />
            </li>
          ))}
        </ul>
      ))}
    </div>
  </section>
);
