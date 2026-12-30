import { useRef } from "react";
import { gsap, useOnceInView } from "../lib/motion";

/** The hero begins before dawn, the closing photo answers: night lifts and the sun comes up over the city, once. */
export function Sunrise() {
  const ref = useRef<HTMLDivElement>(null);
  useOnceInView(
    ref,
    (el) => {
      const [night, sun] = Array.from(el.children);
      return gsap
        .timeline()
        .set(el, { opacity: 1 })
        .fromTo(night, { opacity: 0.72 }, { opacity: 0, duration: 2.2, ease: "power1.inOut" }, 0)
        .fromTo(sun, { yPercent: 46, opacity: 0 }, { yPercent: 0, opacity: 0.9, duration: 1.7, ease: "power2.out" }, 0.1)
        .to(sun, { opacity: 0, duration: 1.4, ease: "power1.inOut" }, 1.5);
    },
    "top 62%",
  );
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-0">
      <span className="absolute inset-0 bg-linear-to-b from-[#0b1438] via-[#1b2350] to-[#3a2140]" />
      <span className="absolute top-[38%] left-[-22%] aspect-square w-[95%] rounded-full bg-[radial-gradient(circle,rgb(255_214_140/0.95)_0%,rgb(255_160_84/0.55)_24%,rgb(255_140_80/0)_66%)] mix-blend-screen" />
    </div>
  );
}
