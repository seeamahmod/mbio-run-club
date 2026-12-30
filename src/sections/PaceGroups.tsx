import { Cadence } from "../components/Cadence";
import { PaceCard } from "../components/PaceCard";
import { SectionHead } from "../components/ui";
import { groups } from "../data/groups";

export const PaceGroups = () => (
  <section data-section="05" className="section-y overflow-hidden bg-white">
    <div className="wrap flex flex-col gap-10 lg:gap-14">
      <SectionHead
        label="02 / Pace groups"
        title={
          <>
            Nobody runs alone.
            <br />
            Nobody gets dropped.
          </>
        }
      >
        <p className="t-lead text-slate">Four pace groups, each with a captain at the front and a sweeper at the back.</p>
      </SectionHead>
      <div className="relative">
        <Cadence className="absolute inset-x-0 -top-8 lg:-top-10" />
        <ul data-stagger className="rail -mx-5 gap-4 px-5 max-lg:scroll-px-5 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 desk:grid-cols-4">
          {groups.map((g) => (
            <li key={g.slug} className="max-md:w-[78vw] max-md:max-w-[315px]">
              <PaceCard group={g} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
