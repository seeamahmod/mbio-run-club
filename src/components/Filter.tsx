type Props<T extends string> = { label: string; value: T; onChange: (value: T) => void; options: readonly { value: T; label: string }[] };

/** Row of pills that narrows a list. Scrolls sideways on small screens. */
export const Filter = <T extends string>({ label, value, onChange, options }: Props<T>) => (
  <div role="group" aria-label={label} className="rail -mx-5 snap-none gap-1.5 px-5 py-1 md:mx-0 md:flex-wrap md:px-0">
    {options.map((o) => (
      <button
        key={o.value}
        type="button"
        aria-pressed={value === o.value}
        onClick={() => onChange(o.value)}
        className={`t-small h-11 rounded-full px-5 font-medium whitespace-nowrap transition-colors duration-300 ${value === o.value ? "bg-ink text-white" : "bg-white hover:bg-sky"}`}
      >
        {o.label}
      </button>
    ))}
  </div>
);
