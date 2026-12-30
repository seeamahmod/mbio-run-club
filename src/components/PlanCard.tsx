import type { Plan } from "../data/plans";
import { ButtonLink, Checklist, Chip } from "./ui";

export const PlanCard = ({ plan }: { plan: Plan }) => (
  <article className={`flex flex-col gap-7 rounded-card p-6 sm:p-8 ${plan.dark ? "on-dark bg-ink text-white" : "bg-fog"}`}>
    <div className="flex items-center justify-between gap-3">
      <h3 className="t-label">{plan.name}</h3>
      {plan.tag && <Chip className="bg-blue text-white">{plan.tag}</Chip>}
    </div>
    <p className="flex flex-col gap-1">
      <span className="t-price">{plan.price}</span>
      <span className={`t-small ${plan.dark ? "text-ash" : "text-slate"}`}>{plan.per}</span>
    </p>
    <Checklist items={plan.features} tone={plan.dark ? "text-sky" : "text-blue"} />
    <ButtonLink to={`/join?plan=${plan.id}`} tone={plan.dark ? "blue" : "white"} className="w-full justify-between">
      {plan.cta}
    </ButtonLink>
  </article>
);
