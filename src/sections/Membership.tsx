import { PlanCard } from "../components/PlanCard";
import { SectionHead } from "../components/ui";
import { plans } from "../data/plans";

export const Membership = () => (
  <section data-section="08" className="section-y bg-white">
    <div className="wrap flex flex-col gap-10 lg:gap-14">
      <SectionHead
        label="05 / Membership"
        title={
          <>
            Running is free.
            <br />
            The extras are optional.
          </>
        }
      >
        <p className="t-lead text-slate">Group runs stay free forever. Pay only if you want plans, coaching or race help.</p>
      </SectionHead>
      <div data-stagger className="grid items-start gap-4 md:gap-5 lg:grid-cols-3">
        {plans.map((p) => (
          <PlanCard key={p.id} plan={p} />
        ))}
      </div>
    </div>
  </section>
);
