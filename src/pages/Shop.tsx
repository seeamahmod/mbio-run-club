import { useState } from "react";
import { Link } from "react-router-dom";
import { Filter } from "../components/Filter";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ConceptNote, MoreLink } from "../components/ui";
import { itemPath, items, ksh, type Item } from "../data/shop";

type Pick = Item["kind"] | "all";
const options: { value: Pick; label: string }[] = [
  { value: "all", label: "Everything" },
  { value: "Wear", label: "To wear" },
  { value: "Carry", label: "To carry" },
];

export function ShopPage() {
  const [pick, setPick] = useState<Pick>("all");
  const shown = items.filter((i) => pick === "all" || i.kind === pick);
  return (
    <>
      <PageHead label="Kit shop" title="Nine things. You need one, and it is the mug." lead="Kit for before, during and mostly after a run. Club and Race squad members take 20% off.">
        <Filter label="Show" value={pick} onChange={setPick} options={options} />
      </PageHead>
      <section className="pb-18 lg:pb-30">
        <div className="wrap flex flex-col gap-12">
          <ul key={pick} aria-live="polite" className="panel-in grid grid-cols-1 gap-x-5 gap-y-10 min-[480px]:grid-cols-2 lg:grid-cols-3">
            {shown.map((i) => (
              <li key={i.slug}>
                <Link to={itemPath(i)} className="group block">
                  <span className="relative block aspect-square overflow-hidden rounded-card bg-line">
                    <Photo name={i.photo} alt={i.alt} sizes="(width >= 1024px) 430px, (width >= 480px) 48vw, 100vw" className="transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]" />
                  </span>
                  <span className="mt-4 flex items-baseline justify-between gap-4">
                    <h2 className="t-item">{i.name}</h2>
                    <span className="shrink-0 font-semibold">{ksh(i.price)}</span>
                  </span>
                  <span className="mt-1 block text-slate">{i.line}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <ConceptNote>A concept shop. You can fill a basket, but there is no payment and no parcel.</ConceptNote>
            <MoreLink to="/membership">How the 20% works</MoreLink>
          </div>
        </div>
      </section>
    </>
  );
}
