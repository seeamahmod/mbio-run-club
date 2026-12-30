import { useState } from "react";
import { Link } from "react-router-dom";
import { Filter } from "../components/Filter";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Chip, Circle, ConceptNote } from "../components/ui";
import { racePath, races, realRaces, type Race } from "../data/races";

type Pick = Race["kind"] | "all";
const options: { value: Pick; label: string }[] = [
  { value: "all", label: "All races" },
  { value: "Club race", label: "Club races" },
  { value: "Trail race", label: "Trail" },
  { value: "Road race", label: "Road" },
  { value: "Relay", label: "Relays" },
];

export function RacesPage() {
  const [pick, setPick] = useState<Pick>("all");
  const shown = races.filter((r) => pick === "all" || r.kind === pick);
  const months = [...new Set(shown.map((r) => r.month))];
  return (
    <>
      <PageHead label="Race calendar" title="Eight reasons to wash your good socks." lead="A sample season, from a first 5K in July to fifty people running one kilometre each in December." />
      <section className="pb-18 lg:pb-30">
        <div className="wrap flex flex-col gap-10">
          <Filter label="Kind of race" value={pick} onChange={setPick} options={options} />
          <div key={pick} aria-live="polite" className="panel-in flex flex-col gap-12">
            {months.map((month) => (
              <div key={month} className="grid gap-5 lg:grid-cols-[220px_1fr] lg:gap-10">
                <h2 className="t-h3 lg:pt-4">{month}</h2>
                <ul className="flex flex-col gap-3">
                  {shown
                    .filter((r) => r.month === month)
                    .map((r) => (
                      <li key={r.slug}>
                        <Link to={racePath(r)} className="group/row grid gap-5 rounded-card bg-white p-3 transition-shadow duration-300 hover:shadow-[0_12px_32px_rgb(13_15_26/0.07)] sm:grid-cols-[220px_1fr_auto] sm:items-center sm:gap-7 sm:pr-6">
                          <span className="relative block aspect-[16/10] overflow-hidden rounded-item sm:aspect-[4/3]">
                            <Photo name={r.photo} alt={r.alt} sizes="(width >= 640px) 300px, 100vw" />
                          </span>
                          <span className="flex flex-col gap-2 max-sm:px-3 max-sm:pb-4">
                            <span className="t-small font-medium text-slate">
                              {r.day} · {r.start}
                            </span>
                            <span className="t-title">{r.name}</span>
                            <span className="text-slate">{r.line}</span>
                            <span className="mt-1 flex flex-wrap gap-1.5">
                              {r.distances.map((d) => (
                                <Chip key={d} className="bg-fog text-ink">
                                  {d}
                                </Chip>
                              ))}
                              <Chip className="bg-sky text-blue">{r.kind}</Chip>
                            </span>
                          </span>
                          <Circle className="size-12 bg-ink text-white max-sm:hidden" />
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
          <ConceptNote>These eight races are invented, with sample dates. You cannot enter them, and no real event is meant.</ConceptNote>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[300px_1fr] desk:grid-cols-[400px_1fr] lg:gap-14 desk:gap-24">
          <div className="flex flex-col gap-4">
            <h2 className="t-h3">Three real ones to look up</h2>
            <p className="text-slate">Kenya has plenty of real races. These are big and well known. Dates, distances and entry rules are on the organisers' own pages, so check there.</p>
          </div>
          <ul>
            {realRaces.map((r) => (
              <li key={r.name} className="border-t border-line py-6">
                <h3 className="t-item">{r.name}</h3>
                <p className="mt-1 text-slate">
                  {r.text} {r.when}.
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
