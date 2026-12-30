import { Accordion } from "../components/Accordion";
import { Photo } from "../components/Photo";
import { RunSummary } from "../components/RunSummary";
import { ConceptNote, Eyebrow } from "../components/ui";
import { appFeatures, appPrivacy, appScreens } from "../data/club";

export const AppPage = () => (
  <>
    <section className="overflow-hidden pt-10 pb-18 lg:pt-16 lg:pb-30">
      <div className="wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_560px] lg:gap-20 max-desk:lg:grid-cols-[1fr_480px] max-desk:lg:gap-10">
        <div className="flex flex-col gap-6">
          <Eyebrow>The Mbio app, a concept</Eyebrow>
          <h1 className="t-h1">An app that wants you to put the phone away.</h1>
          <p className="t-lead max-w-[520px] text-slate">It checks you in, keeps quiet for an hour and hands you your numbers with the chai. This is a design idea. You cannot download it, and we say so before you go looking.</p>
          <ConceptNote>No store page, no waiting list, no beta. The run, the runner and the numbers in the picture are examples.</ConceptNote>
        </div>
        <div className="flex justify-center">
          <RunSummary />
        </div>
      </div>
    </section>
    <section className="on-dark section-y bg-ink text-white">
      <ol className="wrap grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-14">
        {appScreens.map((s) => (
          <li key={s.title} className="border-t border-edge pt-6">
            <h2 className="t-h3">{s.title}</h2>
            <p className="mt-4 text-ash">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
    <section className="section-y bg-white">
      <div className="wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div data-scale className="relative aspect-[5/4] overflow-hidden rounded-panel">
          <Photo name="high-five" alt="Two runners jumping to clap hands on a forest trail" sizes="(width >= 1024px) 620px, 100vw" />
        </div>
        <div>
          <h2 className="t-h3">Three jobs, no more</h2>
          <ul className="mt-6">
            {appFeatures.map((f) => (
              <li key={f.n} className="flex gap-6 border-t border-line py-5">
                <span className="t-small pt-1 font-medium text-blue">{f.n}</span>
                <span>
                  <span className="t-label block">{f.title}</span>
                  <span className="mt-1 block text-slate">{f.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
    <section className="section-y">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[300px_1fr] desk:grid-cols-[400px_1fr] lg:gap-14 desk:gap-24">
        <h2 className="t-h3">Fair questions about an app that is not there</h2>
        <Accordion items={appPrivacy} tone="bg-white" />
      </div>
    </section>
  </>
);
