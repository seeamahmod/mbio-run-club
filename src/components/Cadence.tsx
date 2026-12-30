import { useRef } from "react";
import { dots, groups } from "../data/groups";
import { gsap, useOnceInView } from "../lib/motion";

/** Seconds on screen for one second per kilometre: the four dots keep the true relation between the four paces. */
const SCALE = 0.011;

/**
 * Four dots run beside each other, each at its group's pace. The quick ones wait at the end until the last one is in,
 * then the line closes behind them. Pure decoration: it takes no space and stays away with reduced motion.
 */
export function Cadence({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useOnceInView(
    ref,
    (el) => {
      const runners = Array.from(el.querySelectorAll<HTMLElement>("[data-runner]"));
      const track = el.querySelector("[data-track]")!;
      const close = el.querySelector("[data-close]")!;
      const last = Math.max(...groups.map((g) => g.seconds)) * SCALE;
      const timeline = gsap.timeline().set(el, { opacity: 1 }).from(track, { scaleX: 0, duration: 0.6 });
      groups.forEach((g, i) => {
        const time = g.seconds * SCALE;
        timeline.to(runners[i], { x: () => el.offsetWidth - 8, duration: time, ease: "sine.inOut" }, 0.35);
        // Footsteps: a small lift, quicker for the quicker groups.
        timeline.to(runners[i].firstElementChild, { y: -3, duration: time / 24, ease: "sine.inOut", yoyo: true, repeat: 23 }, 0.35);
      });
      return timeline
        .to(runners, { y: (i) => (1.5 - i) * 6, duration: 0.45, ease: "power2.inOut" }, last + 0.45)
        .to(close, { scaleX: 1, duration: 0.9, ease: "power3.inOut" }, last + 0.55);
    },
    "top 78%",
  );
  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none h-6 opacity-0 ${className}`}>
      <span data-track className="absolute inset-x-0 top-1/2 h-px origin-left bg-line" />
      <span data-close className="absolute inset-x-0 top-1/2 h-px origin-left scale-x-0 bg-blue" />
      {groups.map((g, i) => (
        <span key={g.slug} data-runner className="absolute left-0 size-2" style={{ top: 8 + (i - 1.5) * 6 }}>
          <span className={`block size-2 rounded-full ${dots[g.dot]}`} />
        </span>
      ))}
    </div>
  );
}
