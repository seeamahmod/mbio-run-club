import { RunSummary } from "../components/RunSummary";
import { Eyebrow } from "../components/ui";
import { appFeatures } from "../data/club";

export const AppSection = () => (
  <section data-section="09" className="section-y overflow-hidden">
    <div className="wrap grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-10 desk:grid-cols-[680px_560px] desk:gap-20">
      <div className="flex flex-col gap-8">
        <div className="flex max-w-[560px] flex-col gap-5">
          <Eyebrow>06 / The Mbio app</Eyebrow>
          <h2 className="t-h2s">
            Your splits, your
            <br />
            photos, your progress.
          </h2>
          <p className="t-lead max-w-[400px] text-slate">Everything from your Saturday run lands in one place, a few minutes after you stop your watch.</p>
        </div>
        <ul data-stagger>
          {appFeatures.map((f) => (
            <li key={f.n} className="flex gap-6 border-t border-line py-5">
              <span className="t-small font-medium text-blue">{f.n}</span>
              <div className="flex flex-col gap-1">
                <h3 className="t-label">{f.title}</h3>
                <p className="text-slate">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div data-drift className="max-lg:flex max-lg:justify-center">
        <RunSummary />
      </div>
    </div>
  </section>
);
