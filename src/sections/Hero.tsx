import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { ButtonLink, Eyebrow } from "../components/ui";
import { runPath, saturday } from "../data/runs";

const stats = [
  { value: "12 km", label: "distance" },
  { value: "5:40", label: "avg /km" },
  { value: "38", label: "going" },
];

export const Hero = () => (
  <section data-section="02">
    <div className="wrap flex flex-col gap-10 pt-8 pb-10 lg:gap-12 lg:pt-10">
    <div className="flex flex-col justify-between gap-8 desk:flex-row desk:items-center">
      <h1 className="t-hero">
        Run Nairobi
        <br />
        before it wakes up.
      </h1>
      <div className="flex flex-col gap-6 desk:w-[391px] desk:pt-[15px]">
        <Eyebrow>Free community run club · Nairobi</Eyebrow>
        <p className="t-lead max-w-[340px] text-slate max-desk:max-w-[520px]">Group runs for every pace, four days a week, led by club captains in Karura Forest and around the city.</p>
        <div className="flex flex-wrap gap-3 desk:flex-nowrap">
          <ButtonLink to={runPath(saturday)}>Join Saturday’s run</ButtonLink>
          <ButtonLink to="/runs" tone="white">
            All runs
          </ButtonLink>
        </div>
      </div>
    </div>
    <div data-scale className="relative h-[540px] overflow-hidden rounded-panel sm:h-[560px] lg:h-[640px]">
      <Photo name="hero" priority alt="Six Mbio runners on a red dirt trail in Karura Forest, with the sun rising behind the trees" sizes="(width >= 1366px) 1320px, (width >= 640px) 100vw, 260vw" className="object-[51%_50%]! lg:object-center!" />
      <span aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-[rgb(8_10_15/0)] from-55% to-[rgb(8_10_15/0.55)]" />
      <span aria-hidden="true" className="dawn absolute inset-0" />
      <Link
        to={runPath(saturday)}
        className="absolute inset-x-3 bottom-3 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-row bg-white/90 p-3 backdrop-blur-[10px] transition-colors duration-300 hover:bg-white sm:inset-x-auto sm:bottom-8 sm:left-8 sm:flex-nowrap sm:rounded-full sm:py-2 sm:pr-6 sm:pl-2"
      >
        <span className="flex size-16 flex-col items-center justify-center rounded-full bg-blue text-white max-sm:rounded-tile">
          <span className="text-[10px] leading-[1.2] font-medium text-sky">SAT</span>
          <span className="text-[22px] leading-[1.12] font-semibold tracking-[-0.01em]">20</span>
        </span>
        <span className="max-sm:grow">
          <span className="t-label block">Karura long run</span>
          <span className="t-small block text-slate">06:00 at Limuru Road gate</span>
        </span>
        <span aria-hidden="true" className="h-10 w-px bg-line max-sm:hidden" />
        <span className="flex gap-6 max-sm:w-full max-sm:justify-between max-sm:px-2 max-sm:pb-1">
          {stats.map((s) => (
            <span key={s.label}>
              <span className="t-label block">{s.value}</span>
              <span className="t-tiny block text-slate">{s.label}</span>
            </span>
          ))}
        </span>
      </Link>
    </div>
    </div>
  </section>
);
