import { useRef, useState, type FormEvent } from "react";
import { Choices, TextField } from "../components/Field";
import { Photo } from "../components/Photo";
import { PageHead } from "../components/PageHead";
import { Button, ButtonLink, ConceptNote, QuietButton } from "../components/ui";
import { groupPath } from "../data/groups";
import { believable, clock, findGroup, parseTime } from "../lib/pace";
import { focusFirstError } from "../lib/validate";

const honest = [
  { title: "What it does", text: "It turns your time into a 10K time with Riegel's formula, a common rule from 1977 for comparing distances. Then it adds 18 percent, because our groups run at talking pace and not at racing pace." },
  { title: "What it does not know", text: "Heat, hills, sleep, shoes, last night, and whether your time comes from the coast. Nairobi's height costs newcomers something. If in doubt, take the slower group." },
  { title: "What it cannot replace", text: "One Saturday. Run with the group, try to tell a story, and you will know more than any formula." },
];

export function PaceFinderPage() {
  const form = useRef<HTMLFormElement>(null);
  const [distance, setDistance] = useState("5");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<ReturnType<typeof findGroup> | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const d = Number(distance) as 5 | 10;
    const seconds = parseTime(time);
    const problem = !time.trim() ? "Please type a time." : seconds === null ? "Write it like 27:30, or 1:02:00 for more than an hour." : believable(d, seconds) ? "" : `${clock(seconds)} for ${d}K does not look right. Please check the numbers.`;
    setError(problem);
    setResult(problem ? null : findGroup(d, seconds!));
    if (problem) focusFirstError(form.current);
  };
  const reset = () => {
    setTime("");
    setResult(null);
    setError("");
  };

  return (
    <>
      <PageHead label="Pace finder" title="One time in, one group out." lead="Type in a recent 5K or 10K. No account, no email, no judgement. The sums stay in your browser." />
      <section className="pb-18 lg:pb-30">
        <div className="wrap grid grid-cols-1 gap-5 lg:grid-cols-2">
          <form ref={form} onSubmit={submit} noValidate className="flex flex-col gap-8 rounded-panel bg-white p-6 sm:p-10">
            <h2 className="t-h3">Your recent run</h2>
            <Choices
              label="Distance"
              name="distance"
              value={distance}
              onChange={(v) => {
                setDistance(v);
                setResult(null);
              }}
              options={[
                { value: "5", label: "5K" },
                { value: "10", label: "10K" },
              ]}
            />
            <TextField
              label="Your time"
              value={time}
              onChange={(v) => {
                setTime(v);
                setError("");
                setResult(null);
              }}
              error={error}
              placeholder={distance === "5" ? "27:30" : "57:00"}
              inputMode="text"
              autoComplete="off"
              maxLength={8}
            />
            <Button type="submit" className="mt-auto w-full justify-between">
              Show my group
            </Button>
          </form>
          <div aria-live="polite" className="on-dark relative min-h-[440px] overflow-hidden rounded-panel bg-ink text-white">
            {result ? (
              <div key={result.easyPace} className="panel-in flex h-full flex-col justify-between gap-8 p-6 sm:p-10">
                <div>
                  <p className="text-ash">Start with the</p>
                  <h2 className="t-h2s">{result.group.name}</h2>
                  <p className="mt-2 max-w-[460px] text-ash">{result.group.line}</p>
                </div>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
                  {[
                    ["Possible 10K", clock(result.tenK)],
                    ["10K pace", `${clock(result.racePace)} /km`],
                    ["Your easy pace", `${clock(result.easyPace)} /km`],
                  ].map(([label, value]) => (
                    <div key={label} className="flex flex-col-reverse justify-end">
                      <dt className="t-small text-ash">{label}</dt>
                      <dd className="t-title">{value}</dd>
                    </div>
                  ))}
                </dl>
                {result.easyPace > result.group.seconds + 5 && <p className="text-ash">Your easy pace is a little slower than 6:30. That is fine: the First 5K group walks parts of every run and the sweeper stays with you.</p>}
                <div className="flex flex-wrap gap-3">
                  <ButtonLink to={groupPath(result.group)}>Meet the group</ButtonLink>
                  <QuietButton onClick={reset}>Start again</QuietButton>
                </div>
              </div>
            ) : (
              <>
                <Photo name="many-legs" alt="Runners' legs in white shoes on dark asphalt" sizes="(width >= 1024px) 650px, 100vw" />
                <span aria-hidden="true" className="shade-card absolute inset-0" />
                <p className="t-quote absolute right-6 bottom-6 left-6 sm:right-10 sm:bottom-10 sm:left-10">Never raced? Then you do not need this page. Come with First 5K.</p>
              </>
            )}
          </div>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="wrap flex flex-col gap-12">
          <h2 className="t-h3">How honest is this?</h2>
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
            {honest.map((h) => (
              <div key={h.title} className="border-t border-line pt-6">
                <h3 className="t-item">{h.title}</h3>
                <p className="mt-2 text-slate">{h.text}</p>
              </div>
            ))}
          </div>
          <ConceptNote>General information, not coaching or medical advice. If you have a health condition, ask a doctor before you start running.</ConceptNote>
        </div>
      </section>
    </>
  );
}
