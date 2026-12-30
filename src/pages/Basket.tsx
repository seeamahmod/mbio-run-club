import { useState } from "react";
import { Link } from "react-router-dom";
import { Counter } from "../components/Counter";
import { FormResult } from "../components/Field";
import { TrashIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Button, ButtonLink, Eyebrow } from "../components/ui";
import { itemBySlug, itemPath, ksh, memberPrice } from "../data/shop";
import { useBasket } from "../lib/basket";

export function BasketPage() {
  const { lines, count, ready, set, clear } = useBasket();
  const [member, setMember] = useState(false);
  const [done, setDone] = useState("");
  const price = (slug: string) => (member ? memberPrice(itemBySlug(slug)!.price) : itemBySlug(slug)!.price);
  const total = lines.reduce((sum, l) => sum + price(l.slug) * l.count, 0);

  const finish = () => {
    setDone(`${count} ${count === 1 ? "thing" : "things"} for ${ksh(total)}`);
    clear();
  };

  return (
    <section className="min-h-[70vh] pt-10 pb-18 lg:pt-16 lg:pb-30">
      <div className="wrap flex flex-col gap-10">
        <div className="flex flex-col gap-5">
          <Eyebrow>Kit shop</Eyebrow>
          <h1 className="t-h1">Your basket</h1>
        </div>
        {done ? (
          <div className="max-w-[620px] rounded-panel bg-white p-6 sm:p-10">
            <FormResult title="Demo order: nothing was sent." onReset={() => setDone("")} resetLabel="Back to the empty basket">
              <p>{done}. In a real shop this is where you would choose a pick up at the Saturday run and pay.</p>
            </FormResult>
          </div>
        ) : !lines.length ? (
          <div className="flex flex-col items-start gap-6">
            <p className="t-lead max-w-[480px] text-slate">{ready ? "Nothing in here yet. Lighter to carry, but a bit sad." : "One moment, looking into the basket."}</p>
            <ButtonLink to="/shop">Go to the kit shop</ButtonLink>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_400px] lg:gap-16">
            <ul className="flex flex-col gap-3">
              {lines.map((l) => {
                const item = itemBySlug(l.slug)!;
                return (
                  <li key={l.slug + l.size} className="grid grid-cols-[88px_1fr] items-center gap-4 rounded-card bg-white p-3 sm:grid-cols-[112px_1fr_auto_auto] sm:gap-6 sm:pr-6">
                    <span className="relative aspect-square overflow-hidden rounded-item">
                      <Photo name={item.photo} alt={item.alt} sizes="112px" />
                    </span>
                    <div>
                      <Link to={itemPath(item)} className="t-item underline-offset-4 hover:underline">
                        {item.name}
                      </Link>
                      <p className="text-slate">{l.size}</p>
                      <p className="mt-1 font-semibold">{ksh(price(l.slug) * l.count)}</p>
                    </div>
                    <div className="flex items-center gap-2 max-sm:col-span-2 max-sm:justify-between sm:contents">
                      <Counter label={`Number of ${item.name}, ${l.size}`} value={l.count} onChange={(n) => set(l.slug, l.size, n)} />
                      <button type="button" aria-label={`Remove ${item.name}, ${l.size}`} onClick={() => set(l.slug, l.size, 0)} className="grid size-11 place-items-center rounded-full text-slate transition-colors duration-300 hover:bg-fog hover:text-ink">
                        <TrashIcon />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <aside aria-label="Total" className="flex flex-col gap-6 self-start rounded-card bg-white p-7 lg:sticky lg:top-28">
              <label className="flex cursor-pointer items-center justify-between gap-4">
                <span>
                  <span className="block font-semibold">I am a member</span>
                  <span className="t-small block text-slate">Club or Race squad, 20% off</span>
                </span>
                <span className="relative h-8 w-14 shrink-0 rounded-full bg-line transition-colors duration-300 has-checked:bg-blue has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-blue">
                  <input type="checkbox" checked={member} onChange={(e) => setMember(e.target.checked)} className="peer absolute inset-0 size-full cursor-pointer opacity-0" />
                  <span aria-hidden="true" className="pointer-events-none absolute top-1 left-1 size-6 rounded-full bg-white shadow-sm transition-transform duration-300 ease-out-soft peer-checked:translate-x-6" />
                </span>
              </label>
              <p className="flex items-baseline justify-between gap-4 border-t border-line pt-6">
                <span>Total</span>
                <span className="t-title">{ksh(total)}</span>
              </p>
              <Button onClick={finish} className="w-full justify-between">
                Finish demo order
              </Button>
              <p className="t-small text-slate">Concept shop. There is no payment, and the basket is only saved in this browser.</p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
