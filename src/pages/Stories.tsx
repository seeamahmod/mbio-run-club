import { useState } from "react";
import { Link } from "react-router-dom";
import { Filter } from "../components/Filter";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ConceptNote, MoreLink } from "../components/ui";
import { stories, storyPath, topics } from "../data/stories";

type Pick = (typeof topics)[number] | "all";
const options: { value: Pick; label: string }[] = [{ value: "all", label: "Everything" }, ...topics.map((t) => ({ value: t, label: t }))];

export function StoriesPage() {
  const [pick, setPick] = useState<Pick>("all");
  const [lead, ...rest] = stories;
  const shown = pick === "all" ? rest : stories.filter((s) => s.topic === pick);
  return (
    <>
      <PageHead label="Stories" title="Told at the gate, written down later." lead="How people started, what they learned and who dropped the mandazi. Written by captains and members." />
      <section className="pb-18 lg:pb-30">
        <div className="wrap flex flex-col gap-10">
          <Filter label="Topic" value={pick} onChange={setPick} options={options} />
          {pick === "all" && (
            <article>
              <Link to={storyPath(lead)} className="grid overflow-hidden rounded-panel bg-blue text-white lg:grid-cols-[1fr_520px]">
                <span className="flex flex-col justify-between gap-10 p-6 sm:p-10 lg:p-14">
                  <span className="t-small text-sky">
                    {lead.topic} · {lead.minutes} minutes
                  </span>
                  <span className="flex flex-col gap-5">
                    <h2 className="t-h2s">{lead.title}</h2>
                    <span className="t-lead max-w-[520px] text-sky">{lead.excerpt}</span>
                  </span>
                </span>
                <span className="relative aspect-square max-lg:order-first max-lg:aspect-[4/3]">
                  <Photo name={lead.photo} priority alt={lead.alt} sizes="(width >= 1024px) 520px, 100vw" />
                </span>
              </Link>
            </article>
          )}
          <ul key={pick} aria-live="polite" className="panel-in grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((s) => (
              <li key={s.slug}>
                <article>
                  <Link to={storyPath(s)} className="group block">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-card bg-line">
                      <Photo name={s.photo} alt={s.alt} sizes="(width >= 1024px) 430px, (width >= 640px) 48vw, 100vw" />
                    </span>
                    <span className="t-small mt-5 block text-slate">
                      {s.topic} · {s.minutes} minutes
                    </span>
                    <h2 className="t-quote mt-2 decoration-1 underline-offset-4 group-hover:underline">{s.title}</h2>
                    <span className="mt-2 block text-slate">{s.excerpt}</span>
                  </Link>
                </article>
              </li>
            ))}
            {pick === "all" && (
              <li className="flex flex-col items-start justify-between gap-8 self-start rounded-card bg-white p-7 sm:max-lg:col-span-2 lg:aspect-[4/3]">
                <p className="t-quote">Something happened to you at kilometre nine? We would like to hear it.</p>
                <MoreLink to="/contact">Tell a captain</MoreLink>
              </li>
            )}
          </ul>
          <ConceptNote>Stories, people and numbers are invented for this concept club. Tips about height, rain and shoes are general and not medical advice.</ConceptNote>
        </div>
      </section>
    </>
  );
}
