import { useCallback, useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { mainNav, moreNav } from "../data/nav";
import { useBasket } from "../lib/basket";
import { useLenis } from "../lib/motion";
import { BagIcon, MenuIcon } from "./icons";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { ButtonLink } from "./ui";

/** Leaves while reading down the page and comes back as soon as the visitor scrolls up. */
function useHeaderState() {
  const [state, setState] = useState({ hidden: false, raised: false });
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6 && y > 24) return;
      setState({ hidden: y > last && y > 200, raised: y > 24 });
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return state;
}

function BasketLink() {
  const { count } = useBasket();
  return (
    <Link to="/basket" aria-label={`Basket, ${count} ${count === 1 ? "item" : "items"}`} className="relative grid size-13 shrink-0 place-items-center rounded-full bg-white text-ink max-lg:size-12">
      <BagIcon size={20} />
      {count > 0 && <span className="absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-blue px-1 text-[11px] leading-none font-semibold text-white tabular-nums">{count}</span>}
    </Link>
  );
}

export function Header() {
  const { hidden, raised } = useHeaderState();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = useCallback(() => setOpen(false), []);
  const lenis = useLenis();
  useEffect(close, [pathname, close]);
  const shopping = /^\/(shop|basket)/.test(pathname);

  return (
    <>
      <header
        data-section="01"
        className={`fixed inset-x-0 top-0 z-40 bg-fog transition-[transform,box-shadow] duration-500 ease-out-soft ${raised ? "shadow-[0_1px_0_var(--color-line)]" : ""} ${hidden ? "-translate-y-full focus-within:translate-y-0" : ""}`}
      >
        <div className={`wrap flex items-center justify-between transition-[height] duration-500 ease-out-soft lg:grid lg:grid-cols-[1fr_auto_1fr] ${raised ? "h-[72px] lg:h-20" : "h-[76px] lg:h-[100px]"}`}>
          <Logo className="min-h-11 justify-self-start" />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-7 desk:gap-9">
              {mainNav.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} className="link-line block py-1 leading-[1.4] font-medium">
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2 justify-self-end">
            {shopping && <BasketLink />}
            <ButtonLink to="/#rsvp" className="max-lg:hidden">
              Join a run
            </ButtonLink>
            <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="grid size-12 place-items-center rounded-full bg-blue text-white lg:hidden">
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>
      {open && <MobileMenu lenis={lenis} links={mainNav} more={moreNav} onClose={close} />}
    </>
  );
}
