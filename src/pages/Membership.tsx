import { Accordion } from "../components/Accordion";
import { CheckIcon, MinusIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { PlanCard } from "../components/PlanCard";
import { ConceptNote, MoreLink } from "../components/ui";
import { faqGroups } from "../data/faq";
import { comparison, plans, type Cell } from "../data/plans";

const Value = ({ cell }: { cell: Cell }) => {
  if (typeof cell === "string") return cell;
  return cell ? (
    <>
      <CheckIcon size={16} className="text-blue" />
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <MinusIcon size={16} className="text-ash" />
      <span className="sr-only">Not included</span>
    </>
  );
};

export const MembershipPage = () => (
  <>
    <PageHead label="Membership" title="You are in. Paying is for extras." lead="Most of our runners never pay a shilling. Some want a plan, a test and a cheaper hoodie. A few want a coach who calls." />
    <section className="pb-18 lg:pb-30">
      <div className="wrap grid grid-cols-1 items-stretch gap-4 md:gap-5 lg:grid-cols-3">
        {plans.map((p) => (
          <div key={p.id} className="flex flex-col gap-4 [&>article]:grow [&>article:not(.on-dark)]:bg-white [&>article:not(.on-dark)_a]:bg-fog">
            <PlanCard plan={p} />
            <p className="px-2 text-slate">{p.pitch}</p>
          </div>
        ))}
      </div>
    </section>
    <section className="section-y bg-white">
      <div className="wrap">
        <h2 className="t-h2s">Line by line</h2>
        <div tabIndex={0} role="region" aria-label="Comparison of the three memberships" className="relative mt-10 -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
          <table className="w-full min-w-[720px] table-fixed border-separate border-spacing-0 text-left">
            <thead>
              <tr>
                <th scope="col" className="w-[36%] pb-4">
                  <span className="sr-only">What</span>
                </th>
                {plans.map((p) => (
                  <th key={p.id} scope="col" className="pb-4 font-semibold">
                    {p.name}
                    <span className="t-small block font-normal text-slate">
                      {p.price} {p.per}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            {comparison.map((block) => (
              <tbody key={block.title}>
                <tr>
                  <th scope="colgroup" colSpan={4} className="t-item pt-9 pb-4">
                    {block.title}
                  </th>
                </tr>
                {block.rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="border-t border-line py-4 pr-6 font-normal text-slate">
                      {row.label}
                    </th>
                    {row.cells.map((cell, i) => (
                      <td key={plans[i].id} className="border-t border-line py-4 pr-4 font-medium">
                        <Value cell={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
    <section className="section-y">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[300px_1fr] desk:grid-cols-[400px_1fr] lg:gap-14 desk:gap-24">
        <div className="flex flex-col items-start gap-5">
          <h2 className="t-h3">Before you get your phone out</h2>
          <MoreLink to="/faq">All questions</MoreLink>
          <ConceptNote>Prices are part of a design concept. There is no payment page and no way to join for real.</ConceptNote>
        </div>
        <Accordion items={faqGroups.find((g) => g.id === "money")!.items} tone="bg-white" />
      </div>
    </section>
  </>
);
