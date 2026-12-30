import { TrainingChart } from "../components/TrainingChart";
import { PageHead } from "../components/PageHead";
import { ButtonLink, Checklist, ConceptNote, MoreLink } from "../components/ui";
import { planRules, planStart, total, weeks } from "../data/training";

const days = ["Tuesday", "Thursday", "Saturday", "Sunday"];

export const TrainingPage = () => (
  <>
    <PageHead label="Training" title="Twelve weeks. Four runs in each. One half marathon." lead="The whole plan, free to read. It starts where your first 5K ends and finishes on a Sunday you will talk about for years." />
    <section className="on-dark bg-ink py-14 text-white lg:py-24">
      <div className="wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_600px] lg:gap-20 max-desk:lg:grid-cols-[1fr_520px] max-desk:lg:gap-10">
        <div>
          <h2 className="t-h3">You are ready to start if</h2>
          <Checklist items={planStart} tone="text-sky" className="mt-6 max-w-[520px] gap-4 text-ash" />
        </div>
        <TrainingChart />
      </div>
    </section>
    <section className="section-y bg-white">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="t-h2s">Week by week</h2>
          <p className="max-w-[400px] text-slate">Saturday is always slow. Sunday is slower, until the last one.</p>
        </div>
        <ol className="mt-12">
          {weeks.map((w) => (
            <li key={w.n} id={`week-${w.n}`} className="grid gap-5 border-t border-line py-8 lg:grid-cols-[90px_300px_1fr] lg:gap-10">
              <p className="t-num text-blue">
                <span className="sr-only">Week </span>
                {w.n}
              </p>
              <div>
                <h3 className="t-item">{w.title}</h3>
                <p className="t-small mt-1 font-medium">{total(w)} km in total</p>
                <p className="mt-3 text-slate">{w.note}</p>
              </div>
              <dl className="grid grid-cols-2 gap-2.5 sm:gap-4 desk:grid-cols-4 desk:gap-6">
                {days.map((day, i) => (
                  <div key={day} className="rounded-tile bg-fog p-3.5 sm:p-4">
                    <dt className="t-small flex justify-between gap-2 text-slate">
                      {day}
                      <span className="font-semibold text-ink">{w.days[i] ? `${w.days[i]} km` : "Rest"}</span>
                    </dt>
                    <dd className="mt-2 leading-[1.4]">{[w.tuesday, w.thursday, w.days[2] ? "Easy long run, talking pace" : "Feet up, bag packed", w.n === 12 ? "Half marathon, race day" : "Recovery jog, or a walk"][i]}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </section>
    <section className="section-y">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[300px_1fr] desk:grid-cols-[400px_1fr] lg:gap-14 desk:gap-24">
        <div className="flex flex-col items-start gap-6">
          <h2 className="t-h3">Four rules on the fridge</h2>
          <p className="text-slate">Club members get the plan with their own dates and a note from Captain Chebet when they do too much.</p>
          <ButtonLink to="/membership">See membership</ButtonLink>
          <MoreLink to="/races/pole-pole-half">The race in week twelve</MoreLink>
        </div>
        <div className="flex flex-col gap-10">
          <div className="grid gap-5 sm:grid-cols-2">
            {planRules.map((r) => (
              <div key={r.title} className="rounded-card bg-white p-7">
                <h3 className="t-item">{r.title}</h3>
                <p className="mt-2 text-slate">{r.text}</p>
              </div>
            ))}
          </div>
          <ConceptNote>A sample plan for a concept club. It is general information, not coaching or medical advice, and it does not know your knees.</ConceptNote>
        </div>
      </div>
    </section>
  </>
);
