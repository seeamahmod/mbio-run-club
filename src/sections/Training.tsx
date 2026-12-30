import { TrainingChart } from "../components/TrainingChart";
import { Eyebrow } from "../components/ui";
import { stats } from "../data/training";

export const Training = () => (
  <section data-section="06" className="on-dark section-y bg-ink text-white">
    <div className="wrap grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-10 desk:grid-cols-[640px_600px] desk:gap-20">
      <div className="flex flex-col gap-10">
        <div className="flex max-w-[560px] flex-col gap-5">
          <Eyebrow>03 / Training</Eyebrow>
          <h2 className="t-h2s">
            Twelve weeks from
            <br />
            your first 5K to a<br />
            half marathon.
          </h2>
          <p className="t-lead max-w-[400px] text-ash">A twelve week plan from our captains, with a timed track test every month.</p>
        </div>
        <dl className="flex flex-wrap gap-x-6 gap-y-6 desk:gap-x-12 max-sm:grid max-sm:grid-cols-3 max-sm:gap-x-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end gap-1 sm:w-[120px] desk:w-[140px]">
              <dt className="t-small text-ash">{s.label}</dt>
              <dd data-count className="t-num">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div data-reveal>
        <TrainingChart />
      </div>
    </div>
  </section>
);
