import { useState } from "react";
import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { RunRow } from "../components/RunRow";
import { useWeek, WeekTabs } from "../components/Schedule";
import { Filter } from "../components/Filter";
import { ButtonLink, ConceptNote, MoreLink, PaceChip, SectionHead } from "../components/ui";
import { groups, type GroupSlug } from "../data/groups";
import { runPath, specials, week } from "../data/runs";

type Pick = GroupSlug | "all";
const options: { value: Pick; label: string }[] = [{ value: "all", label: "All groups" }, ...groups.map((g) => ({ value: g.slug, label: `${g.name}, ${g.pace}` }))];

const every = [
  { title: "On time", text: "06:00 is 06:00. We wait for the last runner on the trail, never for the last one in bed." },
  { title: "One in front, one behind", text: "The captain knows the way. The sweeper stays with whoever is last, and enjoys it." },
  { title: "Free", text: "The run costs nothing. The forest, the park and the track have their own small entry fee, paid to them." },
];

export function RunsPage() {
  const { slot, setSlot } = useWeek();
  const [pick, setPick] = useState<Pick>("all");
  const rows = week(slot).filter((r) => pick === "all" || r.groups.includes(pick));
  return (
    <>
      <PageHead label="Weekly runs" title="Three mornings, one evening, one forest." lead="Tuesday on the track, Thursday uphill, Saturday in Karura, Sunday very slowly. Turn up to one or to all of them.">
        <WeekTabs slot={slot} setSlot={setSlot} />
      </PageHead>
      <section aria-label="Schedule" className="pb-18 lg:pb-30">
        <div className="wrap flex flex-col gap-6">
          <Filter label="Show runs for" value={pick} onChange={setPick} options={options} />
          <ul key={slot + pick} aria-live="polite" className="panel-in flex flex-col gap-2 lg:min-h-[476px]">
            {rows.map((run) => (
              <li key={run.slug}>
                <RunRow run={run} />
              </li>
            ))}
          </ul>
          <ConceptNote>Sample schedule for a concept club. The dates, spots and names are invented and nobody will be waiting at the gate, although the places are real.</ConceptNote>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="wrap flex flex-col gap-10 lg:gap-14">
          <SectionHead label="Now and then" title="Not every week. Worth the wait.">
            <p className="t-lead text-slate">Four runs that happen once a month or once a season, and that people talk about in between.</p>
          </SectionHead>
          <ul data-stagger className="grid gap-5 lg:grid-cols-2">
            {specials.map((run) => (
              <li key={run.slug}>
                <Link to={runPath(run)} className="flex h-full flex-col overflow-hidden rounded-card bg-fog transition-colors duration-300 hover:bg-sky">
                  <span className="relative aspect-[3/2] sm:aspect-[2/1]">
                    <Photo name={run.photo} alt={run.alt} sizes="(width >= 1024px) 760px, 116vw" />
                  </span>
                  <span className="flex grow flex-col gap-2 p-6 sm:p-7">
                    <span className="t-small font-medium text-slate">{run.when}</span>
                    <span className="t-title">{run.title}</span>
                    <span className="text-slate">{run.detail}</span>
                    <span className="mt-auto flex flex-wrap gap-1.5 pt-4">
                      {run.chips.map((c) => (
                        <PaceChip key={c.pace} {...c} />
                      ))}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section-y">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[300px_1fr] desk:grid-cols-[400px_1fr] lg:gap-14 desk:gap-24">
          <div className="flex flex-col items-start gap-6">
            <h2 className="t-h3">The same three things, every single time</h2>
            <ButtonLink to="/first-run" tone="ink">
              Your first run
            </ButtonLink>
          </div>
          <ol>
            {every.map((e, i) => (
              <li key={e.title} className="grid gap-2 border-t border-line py-7 sm:grid-cols-[64px_200px_1fr] sm:gap-6">
                <span className="t-small pt-1 font-medium text-blue">0{i + 1}</span>
                <h3 className="t-item">{e.title}</h3>
                <p className="text-slate">{e.text}</p>
              </li>
            ))}
            <li className="border-t border-line pt-4">
              <MoreLink to="/safety">How we keep early runs safe</MoreLink>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
