import { Photo } from "../components/Photo";
import { RsvpForm } from "../components/RsvpForm";
import { Sunrise } from "../components/Sunrise";
import { Eyebrow } from "../components/ui";

export const Cta = () => (
  <section data-section="11" id="rsvp" className="-scroll-mt-16 py-10">
    <div className="wrap">
    <div className="on-dark grid overflow-hidden rounded-panel bg-ink text-white lg:grid-cols-[600fr_720fr]">
      <div className="flex flex-col justify-center gap-10 p-6 py-10 sm:p-10 lg:min-h-[688px] lg:gap-12 desk:p-14">
        <div className="flex flex-col gap-5">
          <Eyebrow>Your first run is free</Eyebrow>
          <h2 className="t-h2 lg:max-desk:text-[44px]">
            Saturday, 06:00.
            <br />
            Karura gate.
          </h2>
          <p className="t-lead max-w-[400px] text-ash">Pick a pace, tell us your first name and meet us at the gate. No kit or experience needed.</p>
        </div>
        <RsvpForm cta="Save my spot for Saturday" when="Saturday, 06:00" place="Limuru Road gate" going="38 runners going this Saturday" />
      </div>
      <div data-scale className="relative overflow-hidden max-lg:order-first max-lg:aspect-square max-lg:max-h-[620px] max-lg:w-full">
        <Photo name="sunrise" alt="Runner stretching on a rock at sunrise with the Nairobi skyline behind her" sizes="(width >= 1024px) 1605px, 240vw" position="93% 50%" />
        <Sunrise />
      </div>
    </div>
    </div>
  </section>
);
