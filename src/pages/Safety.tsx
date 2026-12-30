import { PageHead } from "../components/PageHead";
import { Checklist, ConceptNote, MoreLink } from "../components/ui";
import { behaviour, safety } from "../data/club";

export const SafetyPage = () => (
  <>
    <PageHead label="Safety" title="Everybody who starts, finishes." lead="We run early, sometimes in the dark, in a big city and in a real forest. These are the habits that keep it boring in the good way." />
    <section className="pb-18 lg:pb-30">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr] lg:gap-20">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
            {safety.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="t-small flex min-h-11 items-center rounded-full bg-white px-4 font-medium lg:min-h-10 lg:rounded-none lg:bg-transparent lg:px-0 lg:text-slate lg:hover:text-ink">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-5">
          {safety.map((s) => (
            <section key={s.id} id={s.id} className="grid gap-6 rounded-card bg-white p-6 sm:p-9 desk:grid-cols-2 desk:gap-12">
              <div>
                <h2 className="t-h3">{s.title}</h2>
                <p className="mt-4 text-slate">{s.text}</p>
              </div>
              <Checklist items={s.points} className="gap-3.5 desk:pt-2" />
            </section>
          ))}
        </div>
      </div>
    </section>
    <section className="on-dark section-y bg-blue text-white">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[300px_1fr] desk:grid-cols-[400px_1fr] lg:gap-14 desk:gap-24">
        <h2 className="t-h2s">How we treat each other</h2>
        <ul>
          {behaviour.map((b) => (
            <li key={b} className="t-lead border-t border-white/30 py-5">
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
    <section className="section-y">
      <div className="wrap flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <ConceptNote>General advice from a concept club, not medical or legal advice. Rules, opening hours and emergency lines can change, so check them before you go.</ConceptNote>
        <MoreLink to="/contact">Ask a captain</MoreLink>
      </div>
    </section>
  </>
);
