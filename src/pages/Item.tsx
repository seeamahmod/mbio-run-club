import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Counter } from "../components/Counter";
import { Choices } from "../components/Field";
import { Photo } from "../components/Photo";
import { Button, ConceptNote, Eyebrow, FactList } from "../components/ui";
import { itemBySlug, itemPath, items, ksh, memberPrice, type Item } from "../data/shop";
import { useBasket } from "../lib/basket";
import { NotFound } from "./NotFound";

/** Size, number and the button. An item with one size needs no question. */
function Buy({ item }: { item: Item }) {
  const { add } = useBasket();
  const [size, setSize] = useState(item.sizes.length === 1 ? item.sizes[0] : "");
  const [count, setCount] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState("");

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(""), 6000);
    return () => clearTimeout(timer);
  }, [added]);

  const put = () => {
    if (!size) return setError("Please choose a size.");
    add(item.slug, size, count);
    setAdded(`${count} × ${item.name}${item.sizes.length > 1 ? `, ${size}` : ""}`);
    setCount(1);
  };

  return (
    <div className="flex flex-col gap-6">
      {item.sizes.length > 1 ? (
        <Choices
          label="Size"
          name="size"
          value={size}
          onChange={(v) => {
            setSize(v);
            setError("");
          }}
          error={error}
          options={item.sizes.map((s) => ({ value: s, label: s }))}
        />
      ) : (
        <p>
          <span className="text-slate">Size: </span>
          {item.sizes[0]}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Counter label="Number" value={count} onChange={setCount} />
        <Button onClick={put} className="grow justify-between sm:max-w-[320px]">
          Put in the basket
        </Button>
      </div>
      <p role="status" className="min-h-6">
        {added && (
          <>
            Added: {added}.{" "}
            <Link to="/basket" className="prose-link">
              See the basket
            </Link>
          </>
        )}
      </p>
    </div>
  );
}

export function ItemPage() {
  const item = itemBySlug(useParams().slug ?? "");
  if (!item) return <NotFound />;
  const at = items.indexOf(item);
  const more = [1, 2, 3].map((n) => items[(at + n) % items.length]);
  return (
    <>
      <section className="pt-6 pb-18 lg:pt-10 lg:pb-30">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[660px_1fr] lg:gap-16 max-desk:lg:grid-cols-2 max-desk:lg:gap-10">
          <div className="relative aspect-square overflow-hidden rounded-panel bg-line lg:sticky lg:top-28 lg:self-start">
            <Photo name={item.photo} priority alt={item.alt} sizes="(width >= 1024px) 660px, 100vw" />
          </div>
          <div className="flex flex-col gap-8 lg:py-4">
            <div className="flex flex-col gap-4">
              <Eyebrow>Kit shop</Eyebrow>
              <h1 className="t-h2">{item.name}</h1>
              <p className="flex flex-wrap items-baseline gap-x-4">
                <span className="t-title">{ksh(item.price)}</span>
                <span className="text-slate">{ksh(memberPrice(item.price))} for members</span>
              </p>
              <p className="t-lead text-slate">{item.line}</p>
            </div>
            <Buy key={item.slug} item={item} />
            <div className="flex max-w-[560px] flex-col gap-4">
              {item.about.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <FactList facts={item.details} />
            <ConceptNote>Concept shop: the item, the price and the description are invented. Nothing can be bought.</ConceptNote>
          </div>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="wrap flex flex-col gap-8">
          <h2 className="t-h3">Goes well with</h2>
          <ul className="grid gap-5 sm:grid-cols-3">
            {more.map((i) => (
              <li key={i.slug}>
                <Link to={itemPath(i)} className="group block max-sm:grid max-sm:grid-cols-[112px_1fr] max-sm:items-center max-sm:gap-5">
                  <span className="relative block aspect-square overflow-hidden rounded-card bg-fog">
                    <Photo name={i.photo} alt={i.alt} sizes="(width >= 640px) 430px, 112px" />
                  </span>
                  <span className="flex flex-wrap items-baseline justify-between gap-x-4 sm:mt-4">
                    <span className="t-item underline-offset-4 group-hover:underline">{i.name}</span>
                    <span className="font-semibold max-sm:w-full">{ksh(i.price)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
