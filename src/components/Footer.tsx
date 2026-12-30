import { useRef } from "react";
import { Link } from "react-router-dom";
import { contact, footerNav } from "../data/nav";
import { gsap, prefersReducedMotion, useLenis, useOnceInView } from "../lib/motion";
import { ArrowUpIcon } from "./icons";
import { Wordmark } from "./Wordmark";

/** Footfall: the big letters land one after another, left, right, left, right. */
function Steps() {
  const ref = useRef<HTMLDivElement>(null);
  useOnceInView(
    ref,
    (el) => {
      const timeline = gsap.timeline();
      el.querySelectorAll("path").forEach((letter, i) => {
        const at = i * 0.27;
        const side = i % 2 ? 1 : -1;
        timeline
          .fromTo(letter, { yPercent: 34, rotate: side * 5, opacity: 0, transformOrigin: side < 0 ? "0% 100%" : "100% 100%" }, { yPercent: -5, opacity: 1, duration: 0.2, ease: "power2.out" }, at)
          .to(letter, { yPercent: 0, rotate: 0, duration: 0.14, ease: "power2.in" }, at + 0.2);
      });
      return timeline;
    },
    "top 92%",
  );
  return (
    <div ref={ref} className="wrap overflow-hidden">
      <Wordmark className="block w-full" />
    </div>
  );
}

export function Footer() {
  const lenis = useLenis();
  const toTop = () => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" }));
  return (
    <footer data-section="12" className="on-dark overflow-hidden bg-ink text-white">
      <div className="wrap flex flex-col gap-14 pt-16 pb-10 lg:gap-[72px] lg:pt-24 lg:pb-[54px]">
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
          <div className="flex flex-col items-start gap-3.5">
            <p className="t-small font-medium text-ash">Questions before your first run?</p>
            <Link to="/contact" className="t-num link-line">
              {contact.email}
            </Link>
            <Link to="/contact" className="t-num link-line">
              {contact.phone}
            </Link>
            <p className="text-ash">{contact.place}</p>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[repeat(3,auto)] sm:justify-between lg:justify-start lg:gap-20">
            {footerNav.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className="t-small mb-3.5 font-medium text-ash">{column.title}</p>
                <ul className="flex flex-col gap-3.5 max-lg:gap-1.5">
                  {column.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="link-line inline-block max-lg:py-1.5">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="t-small flex flex-col gap-x-8 gap-y-3 text-ash desk:flex-row desk:items-center desk:justify-between">
          <p>© 2026 Mbio Run Club, Nairobi. Run together.</p>
          <p>Concept website: runs, people and prices are invented. Designed and developed by Seeam</p>
          <ul className="flex gap-6">
            <li>
              <Link to="/privacy" className="link-line max-lg:py-2">
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="link-line max-lg:py-2">
                Terms
              </Link>
            </li>
          </ul>
          <button type="button" onClick={toTop} className="-my-1 inline-flex min-h-7 items-center gap-2.5 self-start font-medium text-white desk:self-auto">
            Back to top
            <ArrowUpIcon size={16} />
          </button>
        </div>
      </div>
      <Steps />
    </footer>
  );
}
