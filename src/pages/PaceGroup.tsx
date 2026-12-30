import { Link, useParams } from "react-router-dom";
import { Photo } from "../components/Photo";
import { RunRow } from "../components/RunRow";
import { ButtonLink, Checklist, DotMark, Eyebrow, MoreLink } from "../components/ui";
import { groupBySlug, groupPath, groups } from "../data/groups";
import { runs } from "../data/runs";
import { NotFound } from "./NotFound";

export function PaceGroupPage() {
  const group = groupBySlug(useParams().slug ?? "");
  if (!group) return <NotFound />;
  const mine = runs.filter((r) => r.slot === 1 && r.groups.includes(group.slug));
  return (
    <>
      <section className="pt-6 pb-18 lg:pt-10 lg:pb-30">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[500px_1fr] lg:gap-20">
          <div data-scale className="relative aspect-[4/5] overflow-hidden rounded-panel max-lg:max-h-[620px] max-lg:w-full">
            <Photo name={group.photo} priority alt={group.alt} sizes="(width >= 1024px) 500px, 100vw" />
          </div>
          <div className="flex flex-col justify-between gap-10 lg:py-6">
            <div className="flex flex-col gap-5">
              <Eyebrow>Pace groups</Eyebrow>
              <h1 className="t-h1">{group.name}</h1>
              <p className="flex items-end gap-2">
                <span className="text-[clamp(5rem,3rem+7vw,9rem)] leading-[0.95] font-semibold tracking-[-0.06em] text-blue">{group.pace}</span>
                <span className="t-item pb-3">per km</span>
              </p>
              <p className="t-quote max-w-[480px] text-balance">{group.line}</p>
            </div>
            <div className="flex max-w-[600px] flex-col gap-4 text-slate">
              {group.about.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
              <MoreLink to={`/captains/${group.captainSlug}`} className="self-start text-ink">
                About {group.captain}
              </MoreLink>
            </div>
          </div>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="wrap grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="t-h3">This is your group if</h2>
            <Checklist items={group.yours} className="t-lead mt-6 gap-4" />
            <p className="mt-8 max-w-[520px] rounded-item bg-fog p-6 text-slate">
              <span className="block font-semibold text-ink">Not sure?</span>
              {group.notYours}
            </p>
          </div>
          <div>
            <h2 className="t-h3">A normal week</h2>
            <dl className="mt-6">
              {group.week.map((d) => (
                <div key={d.day} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[150px_1fr] sm:gap-4">
                  <dt className="font-semibold">{d.day}</dt>
                  <dd className="text-slate">{d.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section className="section-y">
        <div className="wrap flex flex-col gap-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="t-h3">Where to find us this week</h2>
            <ButtonLink to="/pace-finder" tone="ink" className="self-start md:self-auto">
              Check with your 5K time
            </ButtonLink>
          </div>
          <ul className="flex flex-col gap-2">
            {mine.map((r) => (
              <li key={r.slug}>
                <RunRow run={r} />
              </li>
            ))}
          </ul>
          <nav aria-label="Other pace groups" className="flex flex-wrap gap-2 pt-4">
            {groups
              .filter((g) => g !== group)
              .map((g) => (
                <Link key={g.slug} to={groupPath(g)} className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-5 font-medium transition-colors duration-300 hover:bg-sky">
                  <DotMark dot={g.dot} />
                  {g.name}, {g.pace}
                </Link>
              ))}
          </nav>
        </div>
      </section>
    </>
  );
}
