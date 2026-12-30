import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: "expo.out", duration: 1.1 });

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Smooth scroll: Lenis driven by the GSAP ticker, so ScrollTrigger and the scroll position never drift apart. */
const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx", "fx-ready");
    const instance = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, touchMultiplier: 1.4 });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/*
  Scroll effects, named after the hints on the Figma layers:
    data-scale     [scale-on-scroll] and [parallax] photos: a gentle zoom that hangs from the top, so no head leaves the frame
    data-drift     [parallax 1.1] a card that drifts a little faster than the page
    data-reveal    [reveal] rises into place once
    data-stagger   [stagger] the children rise one after another
    data-count     [count-up] the number runs up from zero
    data-grow      [grow] bars grow from their start: "x" or "y"
    data-draw      [draw-on-scroll] a line draws itself with the scroll
*/
const each = (root: HTMLElement, name: string, run: (el: HTMLElement) => void) => root.querySelectorAll<HTMLElement>(`[data-${name}]`).forEach(run);

/** Things already on screen when the page opens stay as they are: nothing flashes away. */
const below = (el: HTMLElement) => el.getBoundingClientRect().top > window.innerHeight * 0.9;

function setupPhotos(root: HTMLElement) {
  each(root, "scale", (frame) => {
    const img = frame.querySelector("img");
    if (!img) return;
    const onScreen = !below(frame);
    gsap.fromTo(
      img,
      { scale: onScreen ? 1 : 1.08, transformOrigin: "50% 0%" },
      { scale: onScreen ? 1.06 : 1, ease: "none", scrollTrigger: { trigger: frame, start: onScreen ? "top top+=300" : "top bottom", end: onScreen ? "bottom top" : "center center", scrub: true } },
    );
  });
  each(root, "drift", (el) => gsap.fromTo(el, { y: 28 }, { y: -28, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }));
}

function setupReveals(root: HTMLElement) {
  each(root, "reveal", (el) => {
    if (below(el)) gsap.from(el, { y: 36, opacity: 0, scrollTrigger: { trigger: el, start: "top 92%", once: true } });
  });
  each(root, "stagger", (el) => {
    if (below(el)) gsap.from(Array.from(el.children), { y: 36, opacity: 0, stagger: 0.09, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });
  each(root, "grow", (el) => {
    const axis = el.dataset.grow === "y" ? { scaleY: 0, transformOrigin: "50% 100%" } : { scaleX: 0, transformOrigin: "0% 50%" };
    gsap.from(Array.from(el.querySelectorAll("[data-bar]")), { ...axis, stagger: 0.07, scrollTrigger: { trigger: el, start: "top 85%", once: true } });
  });
}

function setupCounts(root: HTMLElement) {
  each(root, "count", (el) => {
    const text = el.textContent ?? "";
    const target = parseInt(text.replace(/\D/g, ""), 10);
    const suffix = text.replace(/[\d,]/g, "");
    const state = { v: 0 };
    gsap.to(state, {
      v: target,
      duration: 1.6,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => {
        el.textContent = Math.round(state.v).toLocaleString("en-US") + suffix;
      },
    });
  });
}

function setupDraws(root: HTMLElement) {
  root.querySelectorAll<SVGPathElement>("path[data-draw]").forEach((path) => {
    const length = path.getTotalLength();
    gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: path.ownerSVGElement!, start: "top 85%", end: "bottom 55%", scrub: 0.6 } });
  });
}

/** Wires every data-attribute effect inside `root`. Runs again when `key` (the route) changes. */
export function useScrollFx(rootRef: RefObject<HTMLElement | null>, key: string) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      setupPhotos(root);
      setupReveals(root);
      setupCounts(root);
      setupDraws(root);
    }, root);

    // Fonts and late photos change the layout.
    let timer = 0;
    const refresh = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    document.fonts.ready.then(refresh);
    const imgs = Array.from(root.querySelectorAll("img")).filter((img) => !img.complete);
    imgs.forEach((img) => img.addEventListener("load", refresh, { once: true }));

    return () => {
      clearTimeout(timer);
      imgs.forEach((img) => img.removeEventListener("load", refresh));
      ctx.revert();
    };
  }, [rootRef, key]);
}

/** Plays a small timeline once, the first time its element is scrolled into view. Not at all with reduced motion. */
export function useOnceInView(ref: RefObject<HTMLElement | null>, build: (el: HTMLElement) => gsap.core.Timeline, start = "top 80%") {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const timeline = build(el).pause(0);
      ScrollTrigger.create({ trigger: el, start, once: true, onEnter: () => timeline.play() });
    }, el);
    return () => ctx.revert();
    // The timeline is built once for the life of the element.
  }, []);
}
