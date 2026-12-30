import { Link, useParams } from "react-router-dom";
import { Photo } from "../components/Photo";
import { RunRow } from "../components/RunRow";
import { Eyebrow, FactList } from "../components/ui";
import { captainBySlug, captainPath, captains } from "../data/captains";
import { groupPath, groups } from "../data/groups";
import { runBySlug } from "../data/runs";
import { NotFound } from "./NotFound";

export function CaptainPage() {
  const captain = captainBySlug(useParams().slug ?? "");
  if (!captain) return <NotFound />;
  const group = groups.find((g) => g.captainSlug === captain.slug);
  const at = captains.indexOf(captain);
  const next = captains[(at + 1) % captains.length];
  return (
    <>
      <section className="pt-10 pb-18 lg:pt-16 lg:pb-30">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[1fr_480px] lg:gap-20">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              <Eyebrow>{captain.role}</Eyebrow>
              <h1 className="t-h1">{captain.name}</h1>
              <p className="t-h3 max-w-[600px] text-slate">{captain.line}</p>
            </div>
            <div className="t-lead flex max-w-[620px] flex-col gap-4">
              {captain.story.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <FactList facts={captain.facts} className="max-w-[620px]" />
            {group && (
              <p>
                Leads the{" "}
                <Link to={groupPath(group)} className="prose-link">
                  {group.name} at {group.pace} per km
                </Link>
                .
              </p>
            )}
          </div>
          <div className="flex flex-col gap-5 max-lg:order-first">
            <div data-scale className="relative aspect-[4/5] overflow-hidden rounded-panel max-lg:max-h-[560px] max-lg:w-full">
              <Photo name={captain.photo} priority alt={captain.alt} sizes="(width >= 1024px) 480px, 100vw" />
            </div>
            <figure className="rounded-card bg-blue p-7 text-white max-lg:hidden">
              <blockquote className="t-quote">“{captain.advice}”</blockquote>
              <figcaption className="t-small mt-4 text-sky">Advice, given to everyone</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="wrap flex flex-col gap-8">
          <h2 className="t-h3">Run with {captain.name.replace("Captain ", "")}</h2>
          <ul className="flex flex-col gap-2 [&_a]:bg-fog [&_a>span:first-child:not(.bg-blue)]:bg-white">
            {captain.runs.map((slug) => (
              <li key={slug}>
                <RunRow run={runBySlug(slug)!} />
              </li>
            ))}
          </ul>
          <p className="pt-2 text-slate">
            Next in line:{" "}
            <Link to={captainPath(next.slug)} className="prose-link">
              {next.name}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
