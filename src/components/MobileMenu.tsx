import type Lenis from "lenis";
import { useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { CloseIcon } from "./icons";
import { Logo } from "./Logo";
import { ButtonLink } from "./ui";

type NavItem = { to: string; label: string };
type Props = { lenis: Lenis | null; links: readonly NavItem[]; more: readonly NavItem[]; onClose: () => void };

/** Full-screen menu below the desktop layout. Locks the page, keeps the focus inside and gives it back when it closes. */
export function MobileMenu({ lenis, links, more, onClose }: Props) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    lenis?.stop();
    const items = () => Array.from(panel.current!.querySelectorAll<HTMLElement>("a,button"));
    items()[1]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const all = items();
      const [edge, other] = e.shiftKey ? [all[0], all[all.length - 1]] : [all[all.length - 1], all[0]];
      if (document.activeElement !== edge) return;
      e.preventDefault();
      other.focus();
    };
    const wide = window.matchMedia("(width >= 1024px)");
    wide.addEventListener("change", onClose);
    document.addEventListener("keydown", onKey);
    return () => {
      wide.removeEventListener("change", onClose);
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      lenis?.start();
      opener?.focus();
    };
  }, [lenis, onClose]);

  return (
    <div ref={panel} data-lenis-prevent role="dialog" aria-modal="true" aria-label="Menu" className="on-dark fixed inset-0 z-50 flex animate-[menu-in_.45s_var(--ease-out-soft)] flex-col overflow-y-auto bg-ink text-white lg:hidden">
      <div className="wrap flex h-[76px] shrink-0 items-center justify-between">
        <Logo className="min-h-11" tag="text-ash" />
        <button type="button" aria-label="Close menu" onClick={onClose} className="grid size-12 place-items-center rounded-full bg-white text-ink">
          <CloseIcon />
        </button>
      </div>
      <nav aria-label="Mobile" className="wrap flex grow flex-col justify-between gap-8 pt-6 pb-8">
        <ul>
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} onClick={onClose} className="block py-1.5 text-[clamp(2.25rem,10vw,3.5rem)] leading-[1.12] font-medium tracking-[-0.04em] aria-[current=page]:text-ash">
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-6">
          <ul className="grid grid-cols-2 gap-x-4 border-t border-white/16 pt-4">
            {more.map((l) => (
              <li key={l.to}>
                <Link to={l.to} onClick={onClose} className="flex min-h-11 items-center text-ash">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink to="/#rsvp" onClick={onClose} className="w-full justify-between">
            Join a run
          </ButtonLink>
        </div>
      </nav>
    </div>
  );
}
