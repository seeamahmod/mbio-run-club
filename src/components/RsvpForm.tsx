import { useId, useRef, useState, type FormEvent } from "react";
import { groups, type GroupSlug } from "../data/groups";
import { focusFirstError } from "../lib/validate";
import { CheckIcon } from "./icons";
import { Button, Circle, DotMark, QuietButton } from "./ui";

type Props = { cta: string; when: string; place: string; going: string; allow?: readonly GroupSlug[]; start?: GroupSlug };

const crew = [
  { initials: "WK", tone: "bg-ember" },
  { initials: "OM", tone: "bg-blue" },
  { initials: "AN", tone: "bg-leaf" },
  { initials: "BK", tone: "bg-violet" },
];

/** Pace group and first name, nothing else. Used in the closing panel of the home page and on every run. */
export function RsvpForm({ cta, when, place, going, allow, start = "social" }: Props) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [group, setGroup] = useState<GroupSlug>(start);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const chosen = groups.find((g) => g.slug === group)!;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const problem = !name.trim() ? "Please tell us your first name, so somebody can shout it." : /\d|@/.test(name) ? "Only a first name, please. No numbers or email needed." : "";
    setError(problem);
    if (problem) focusFirstError(form.current);
    else setSaved(true);
  };
  const reset = () => {
    setSaved(false);
    setName("");
    setGroup(start);
  };

  if (saved)
    return (
      <div role="status" tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })} className="panel-in flex min-h-[270px] flex-col items-start justify-between gap-6 outline-none">
        <div className="flex gap-4">
          <Circle className="size-10 bg-blue text-white">
            <CheckIcon />
          </Circle>
          <div className="flex flex-col gap-2">
            <p className="t-item">See you there, {name.trim()}.</p>
            <p className="text-ash">
              {when}, {place}. Look for {chosen.captain} and the {chosen.name}, {chosen.pace} per km.
            </p>
            <p className="t-small text-ash">Demo form: nothing was sent and no spot was really saved.</p>
          </div>
        </div>
        <QuietButton onClick={reset}>Save another spot</QuietButton>
      </div>
    );

  return (
    <form ref={form} onSubmit={submit} noValidate className="flex flex-col gap-4">
      <fieldset className="min-w-0">
        <legend className="t-small mb-4 font-medium text-ash">Pick your pace group</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {groups.map((g) => {
            const open = !allow || allow.includes(g.slug);
            return (
              <label
                key={g.slug}
                title={open ? g.name : `${g.name} does not run this session`}
                className={`t-small relative flex h-[46px] items-center justify-center gap-2 rounded-full border border-edge px-2 font-medium whitespace-nowrap transition-colors duration-300 has-checked:border-white has-checked:bg-white has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-white ${open ? "cursor-pointer hover:border-ash" : "text-ash line-through"}`}
              >
                <input type="radio" name={`${id}-group`} value={g.slug} disabled={!open} checked={group === g.slug} onChange={() => setGroup(g.slug)} aria-label={`${g.name}, ${g.pace} per km`} className="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-default" />
                <DotMark dot={g.dot} />
                {g.pace} /km
              </label>
            );
          })}
        </div>
      </fieldset>
      <div>
        <label htmlFor={`${id}-name`} className="sr-only">
          Your first name
        </label>
        <input
          id={`${id}-name`}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
          placeholder="Your first name"
          autoComplete="given-name"
          maxLength={30}
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-error`}
          className={`h-13 w-full rounded-full border bg-panel px-5 text-white transition-colors placeholder:text-ash placeholder:opacity-100 focus:border-ash ${error ? "border-orange" : "border-edge"}`}
        />
        <p id={`${id}-error`} className="t-small mt-2 text-[#ff9c7e] empty:hidden">
          {error}
        </p>
      </div>
      <Button type="submit" className="w-full justify-between">
        {cta}
      </Button>
      <div className="flex items-center gap-3 pt-1">
        <ul aria-hidden="true" className="flex -space-x-2.5">
          {crew.map((c) => (
            <li key={c.initials} className={`grid size-8 place-items-center rounded-full border-2 border-ink text-[10px] leading-none font-semibold text-white ${c.tone}`}>
              {c.initials}
            </li>
          ))}
        </ul>
        <p className="t-small text-ash">{going}</p>
      </div>
    </form>
  );
}
