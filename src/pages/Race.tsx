import { Link, useParams } from "react-router-dom";
import { Photo } from "../components/Photo";
import { ButtonLink, Chip, ConceptNote, FactList } from "../components/ui";
import { photo } from "../data/photos";
import { raceBySlug, racePath, races } from "../data/races";
import { NotFound } from "./NotFound";

export function RacePage() {
  const race = raceBySlug(useParams().slug ?? "");
  if (!race) return <NotFound />;
  const at = races.indexOf(race);
  const next = races[(at + 1) % races.length];
  const { width, height } = photo(race.photo);
  return (
    <>
      <section className="pt-6 lg:pt-10">
        <div className="wrap">
          <div className="on-dark grid overflow-hidden rounded-panel bg-ink text-white lg:grid-cols-2">
            <div className="flex flex-col justify-between gap-12 p-6 py-8 sm:p-10 desk:p-14">
              <p className="t-item flex justify-between gap-4">
                <span>
                  {race.day} {race.month}
                </span>
                <span className="text-ash">{race.start}</span>
              </p>
              <div className="flex flex-col gap-5">
                <h1 className="t-h1">{race.name}</h1>
                <p className="t-lead max-w-[480px] text-ash">{race.line}</p>
                <p className="flex flex-wrap gap-1.5">
                  {race.distances.map((d) => (
                    <Chip key={d}>{d}</Chip>
                  ))}
                </p>
              </div>
            </div>
            <div data-scale className={`relative overflow-hidden max-lg:order-first ${height >= width ? "aspect-square" : "aspect-[4/3] lg:min-h-full"}`}>
              <Photo name={race.photo} priority alt={race.alt} sizes="(width >= 1024px) 1100px, 140vw" position={race.photo === "sunrise" ? "78% 50%" : undefined} />
            </div>
          </div>
        </div>
      </section>
      <section className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_420px] lg:gap-24">
          <div className="flex flex-col gap-12">
            <div className="t-lead flex max-w-[680px] flex-col gap-4">
              {race.about.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <div>
              <h2 className="t-h3">The course</h2>
              <ol className="mt-6 max-w-[680px]">
                {race.course.map((c, i) => (
                  <li key={c} className="flex gap-6 border-t border-line py-4">
                    <span className="font-semibold text-blue">{i + 1}</span>
                    {c}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="t-h3">The morning</h2>
              <ol className="mt-6 max-w-[680px]">
                {race.schedule.map((s) => (
                  <li key={s.at} className="grid grid-cols-[84px_1fr] gap-4 border-t border-line py-4">
                    <span className="font-semibold">{s.at}</span>
                    <span className="text-slate">{s.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <aside aria-label="Short facts" className="flex flex-col gap-6 self-start rounded-card bg-white p-7 lg:sticky lg:top-28">
            <FactList
              facts={[
                { label: "Kind", value: race.kind },
                { label: "Where", value: race.place },
                { label: "Good for", value: race.good },
              ]}
            />
            <ButtonLink to={race.prepare.to} className="w-full justify-between whitespace-normal">
              {race.prepare.label}
            </ButtonLink>
            <ConceptNote>An invented race with a sample date. There is no entry form, because there is no race.</ConceptNote>
          </aside>
        </div>
      </section>
      <section className="pb-18 lg:pb-30">
        <p className="wrap text-slate">
          Next in the calendar:{" "}
          <Link to={racePath(next)} className="prose-link">
            {next.name}, {next.day} {next.month}
          </Link>
        </p>
      </section>
    </>
  );
}
