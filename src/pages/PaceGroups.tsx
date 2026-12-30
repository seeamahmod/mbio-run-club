import { Link } from "react-router-dom";
import { PaceCard } from "../components/PaceCard";
import { PageHead } from "../components/PageHead";
import { ButtonLink, ConceptNote, DotMark, MoreLink } from "../components/ui";
import { dots, groupPath, groups } from "../data/groups";
import { clock } from "../lib/pace";

const LONG_RUN = 12;
const slowest = Math.max(...groups.map((g) => g.seconds));

export const PaceGroupsPage = () => (
  <>
    <PageHead label="Pace groups" title="Four speeds. One of them is yours." lead="Choose the group where you can still finish a sentence. You can change every week, and nobody keeps a record of it.">
      <ButtonLink to="/pace-finder">Find my pace</ButtonLink>
    </PageHead>
    <section className="pb-18 lg:pb-30">
      <ul data-stagger className="wrap rail gap-4 max-lg:scroll-px-5 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible desk:grid-cols-4">
        {groups.map((g) => (
          <li key={g.slug} className="max-md:w-[78vw] max-md:max-w-[315px]">
            <PaceCard group={g} />
          </li>
        ))}
      </ul>
    </section>
    <section className="section-y bg-white">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[300px_1fr] desk:grid-cols-[400px_1fr] lg:gap-14 desk:gap-24">
        <div className="flex flex-col gap-5">
          <h2 className="t-h3">Twelve kilometres, four arrival times</h2>
          <p className="t-lead text-slate">On Saturday every group starts at 06:00. Twenty-four minutes lie between the first and the last runner. That is exactly how long the chai needs.</p>
        </div>
        <ul data-grow="x" className="flex flex-col gap-7">
          {groups.map((g) => (
            <li key={g.slug}>
              <div className="flex items-baseline justify-between gap-4">
                <Link to={groupPath(g)} className="t-item link-line">
                  {g.name}
                </Link>
                <span className="font-semibold tabular-nums">
                  {clock(g.seconds * LONG_RUN)}
                  <span className="sr-only"> for 12 km</span>
                </span>
              </div>
              <div aria-hidden="true" className="mt-3 h-2.5 rounded-full bg-fog">
                <div data-bar className={`h-full rounded-full ${dots[g.dot]}`} style={{ width: `${(g.seconds / slowest) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
    <section className="section-y">
      <div className="wrap flex flex-col gap-10">
        <h2 className="t-h3">Side by side</h2>
        <div tabIndex={0} role="region" aria-label="Table of the four pace groups" className="relative -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
          <table className="w-full min-w-[860px] table-fixed border-separate border-spacing-0 text-left">
            <thead>
              <tr>
                <th scope="col" className="w-[150px] pb-5">
                  <span className="sr-only">What</span>
                </th>
                {groups.map((g) => (
                  <th key={g.slug} scope="col" className="pr-6 pb-5 font-semibold">
                    <span className="flex items-center gap-2">
                      <DotMark dot={g.dot} />
                      {g.name}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="align-top">
              {(
                [
                  ["Pace", (g) => `${g.pace} per km`],
                  ["Is it you?", (g) => g.yours[0]],
                  ["Sounds like", (g) => g.sound],
                  ["In front", (g) => g.captain],
                ] as [string, (g: (typeof groups)[number]) => string][]
              ).map(([label, value]) => (
                <tr key={label}>
                  <th scope="row" className="t-small border-t border-line py-5 pr-4 font-normal text-slate">
                    {label}
                  </th>
                  {groups.map((g) => (
                    <td key={g.slug} className="border-t border-line py-5 pr-6">
                      {value(g)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <ConceptNote>The captains and groups are invented for this concept club. The arithmetic is real.</ConceptNote>
          <MoreLink to="/captains">Meet all the captains</MoreLink>
        </div>
      </div>
    </section>
  </>
);
