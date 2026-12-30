import { Link } from "react-router-dom";
import { Accordion } from "../components/Accordion";
import { Eyebrow } from "../components/ui";
import { homeFaq } from "../data/faq";

export const Faq = () => (
  <section data-section="10" className="section-y bg-white">
    <div className="wrap flex flex-col items-center gap-10 lg:gap-14">
      <div className="flex max-w-[760px] flex-col items-center gap-5 text-center">
        <Eyebrow>07 / FAQ</Eyebrow>
        <h2 className="t-h2">
          New to running?
          <br />
          Start here.
        </h2>
        <p className="t-lead max-w-[400px] text-slate">
          Short answers to what new runners ask us most. Still unsure? Message a captain on{" "}
          <Link to="/contact#follow" className="underline decoration-1 underline-offset-4 hover:text-ink">
            WhatsApp
          </Link>
          .
        </p>
      </div>
      <div className="w-full max-w-[1080px]">
        <Accordion items={homeFaq} />
      </div>
    </div>
  </section>
);
