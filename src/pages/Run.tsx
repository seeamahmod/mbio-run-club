import { useParams } from "react-router-dom";
import { ClockIcon, PinIcon, RouteIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { RsvpForm } from "../components/RsvpForm";
import { RunRow } from "../components/RunRow";
import { Checklist, ConceptNote, Eyebrow, MoreLink, PaceChip } from "../components/ui";
import { photo } from "../data/photos";
import { runBySlug, runs } from "../data/runs";
import { NotFound } from "./NotFound";

export function RunPage() {
  const run = runBySlug(useParams().slug ?? "");
  if (!run) return <NotFound />;
  // Groups of people need a wide frame, single runners stand beside the text.
  const { width, height } = photo(run.photo);
  const wide = width > height * 1.4;
  const facts = [
    { icon: ClockIcon, label: "When", value: run.when },
    { icon: RouteIcon, label: "Distance", value: run.distance },
    { icon: PinIcon, label: "Meet", value: run.meet },
  ];
  const others = runs.filter((r) => r !== run && (r.slot === run.slot || r.captain.slug === run.captain.slug)).slice(0, 3);

  return (
    <>
      <section className="pt-6 pb-18 lg:pt-10 lg:pb-30">
        <div className={`wrap grid grid-cols-1 ${wide ? "gap-10" : "items-stretch gap-8 lg:grid-cols-[1fr_560px] lg:gap-16"}`}>
          <div className="flex flex-col justify-between gap-10 lg:py-6">
            <div className="flex flex-col items-start gap-5">
              <Eyebrow>{run.slot === "special" ? "Special run" : "Weekly run"}</Eyebrow>
              <h1 className="t-h1">{run.title}</h1>
              <p className="t-lead max-w-[560px] text-slate">{run.lead}</p>
              <div className="flex flex-wrap gap-1.5">
                {run.chips.map((c) => (
                  <PaceChip key={c.pace} {...c} />
                ))}
              </div>
            </div>
            <dl className="grid gap-x-8 sm:grid-cols-3">
              {facts.map(({ icon: FactIcon, label, value }) => (
                <div key={label} className="border-t border-line py-4">
                  <dt className="t-small flex items-center gap-2 text-slate">
                    <FactIcon size={16} className="text-blue" />
                    {label}
                  </dt>
                  <dd className="mt-1.5 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-scale className={`relative overflow-hidden rounded-panel ${wide ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-[600px]" : "aspect-[4/5] max-lg:aspect-[4/3] max-sm:aspect-square"}`}>
            <Photo name={run.photo} priority alt={run.alt} sizes={wide ? "(width >= 1366px) 1320px, 140vw" : "(width >= 1024px) 560px, 100vw"} />
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="wrap grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <h2 className="t-h3">How it unfolds</h2>
            <ol className="mt-8">
              {run.unfolds.map((u) => (
                <li key={u.at} className="grid grid-cols-[84px_1fr] gap-4 border-t border-line py-5">
                  <span className="t-item">{u.at}</span>
                  <span className="pt-0.5 text-slate">{u.text}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="t-h3">The route</h2>
            <ol className="relative mt-8 flex flex-col gap-7 border-l-2 border-line pl-7">
              {run.route.map((r, i) => (
                <li key={r} className="relative">
                  <span aria-hidden="true" className={`absolute top-1.5 -left-[35px] size-3 rounded-full ring-4 ring-white ${i === run.route.length - 1 ? "bg-orange" : "bg-blue"}`} />
                  {r}
                </li>
              ))}
            </ol>
            <dl className="mt-10 grid grid-cols-2 gap-6 rounded-item bg-fog p-6">
              <div>
                <dt className="t-small text-slate">Under your feet</dt>
                <dd className="mt-1 font-semibold">{run.surface}</dd>
              </div>
              <div>
                <dt className="t-small text-slate">Effort</dt>
                <dd className="mt-1 font-semibold">{run.effort}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[1fr_600px] lg:gap-16">
          <div className="flex flex-col gap-10">
            <div>
              <h2 className="t-h3">What to bring</h2>
              <Checklist items={run.bring} className="mt-5 gap-3" />
            </div>
            <div>
              <h2 className="t-h3">Getting there</h2>
              <p className="mt-4 font-semibold">{run.meet}</p>
              <p className="mt-2 max-w-[600px] text-slate">{run.meetNote}</p>
              <p className="mt-3 max-w-[600px] text-slate">{run.travel}</p>
            </div>
            <MoreLink to={`/captains/${run.captain.slug}`} className="self-start">
              Led by {run.captain.name}
            </MoreLink>
          </div>
          <div className="on-dark self-start rounded-panel bg-ink p-6 py-8 text-white sm:p-10">
            <h2 className="t-h3">Save a spot</h2>
            <p className="mt-3 mb-8 text-ash">{run.when}. You can also just turn up.</p>
            <RsvpForm key={run.slug} cta="Save my spot" when={run.when} place={run.meet} going={run.spots === "Open to all" ? "Open to all, no limit" : run.spots} allow={run.groups} start={run.groups.includes("social") ? "social" : run.groups[0]} />
          </div>
        </div>
      </section>

      <section className="pb-18 lg:pb-30">
        <div className="wrap flex flex-col gap-6">
          <h2 className="t-h3">Also on the calendar</h2>
          <ul className="flex flex-col gap-2">
            {others.map((r) => (
              <li key={r.slug}>
                <RunRow run={r} />
              </li>
            ))}
          </ul>
          <ConceptNote>Sample run of a concept club, with invented dates and numbers. Opening hours and entry fees belong to the places themselves and change.</ConceptNote>
        </div>
      </section>
    </>
  );
}
