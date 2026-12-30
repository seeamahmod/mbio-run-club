import { Photo } from "../components/Photo";
import { SectionHead } from "../components/ui";

const frame = "relative overflow-hidden rounded-card bg-[#aeb6c2]";

export const Community = () => (
  <section data-section="07" className="section-y">
    <div className="wrap flex flex-col gap-10 lg:gap-14">
      <SectionHead
        label="04 / After the run"
        title={
          <>
            Chai, mandazi and
            <br />
            the best gossip in town.
          </>
        }
      >
        <p className="t-lead text-slate">Every Saturday ends at the gate with chai, mandazi and new friends. That is why people stay.</p>
      </SectionHead>
      <div data-stagger className="grid gap-4 md:grid-cols-[292fr_348fr] md:gap-5 desk:grid-cols-[640fr_292fr_348fr] desk:grid-rows-[270px_270px]">
        <div data-scale className={`${frame} aspect-[8/7] md:col-span-2 desk:col-span-1 desk:row-span-2 desk:aspect-auto`}>
          <Photo name="chai" alt="Five runners laughing with mugs of chai at the forest gate" sizes="(width >= 1366px) 700px, 100vw" position="50% 0%" />
        </div>
        <div data-scale className={`${frame} aspect-[5/4] md:aspect-auto md:h-[270px]`}>
          <Photo name="high-five" alt="Two runners jumping to clap hands on a forest trail" sizes="(width >= 1366px) 340px, (width >= 768px) 46vw, 100vw" position="50% 0%" />
        </div>
        <figure className="flex min-h-[220px] flex-col justify-between rounded-card bg-blue p-7 text-white">
          <blockquote className="t-quote">“I joined to get fit. I stayed for the people.”</blockquote>
          <figcaption className="t-small text-sky">Njeri K. · member since 2023</figcaption>
        </figure>
        <div data-scale className={`${frame} aspect-[4/3] sm:aspect-[22/9] md:col-span-2 desk:aspect-auto`}>
          <Photo name="city" alt="A large group running down a wide Nairobi road at dawn, with the city towers behind them" sizes="(width >= 1366px) 660px, (width >= 640px) 100vw, 180vw" position="50% 50%" />
        </div>
      </div>
    </div>
  </section>
);
