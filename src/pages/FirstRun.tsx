import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ButtonLink, ConceptNote, MoreLink } from "../components/ui";
import { firstRun, firstRunBring } from "../data/club";

export const FirstRunPage = () => (
  <>
    <PageHead label="Your first run" title="What happens, minute by minute." lead="The scariest part of a first group run is not knowing where to stand. So here is where to stand.">
      <ButtonLink to="/#rsvp">Save a spot</ButtonLink>
    </PageHead>
    <section className="pb-18 lg:pb-30">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[1fr_480px] lg:gap-20">
        <ol>
          {firstRun.map((s) => (
            <li key={s.at} data-reveal className="grid gap-3 border-t border-line py-8 sm:grid-cols-[180px_1fr] sm:gap-8">
              <span className="t-title text-blue max-sm:text-[20px]">{s.at.replace("Friday, ", "Fri ").replace("Saturday, ", "Sat ")}</span>
              <div>
                <h2 className="t-item">{s.title}</h2>
                <p className="mt-2 max-w-[560px] text-slate">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="max-lg:order-first">
          <div className="flex flex-col gap-5 lg:sticky lg:top-28">
            <div data-scale className="relative aspect-[5/4] overflow-hidden rounded-panel">
              <Photo name="chai" alt="Runners laughing with mugs of chai at the forest gate" sizes="(width >= 1024px) 480px, 100vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section-y bg-white">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[300px_1fr] desk:grid-cols-[400px_1fr] lg:gap-14 desk:gap-24">
        <div className="flex flex-col items-start gap-5">
          <h2 className="t-h3">What you need</h2>
          <p className="text-slate">Less than the shops say. If you can walk to the bus, you can start.</p>
          <MoreLink to="/stories/one-good-pair-of-shoes">About shoes</MoreLink>
          <MoreLink to="/safety">About safety</MoreLink>
        </div>
        <div className="flex flex-col gap-8">
          <dl>
            {firstRunBring.map((b) => (
              <div key={b.item} className="flex justify-between gap-6 border-t border-line py-4">
                <dt>{b.item}</dt>
                <dd className={`text-right font-semibold ${b.need === "No" ? "text-slate" : ""}`}>{b.need}</dd>
              </div>
            ))}
          </dl>
          <ConceptNote>A sample morning at a concept club: nobody will be at the gate with a blue sign. The forest is real, and so is its entry fee.</ConceptNote>
        </div>
      </div>
    </section>
  </>
);
