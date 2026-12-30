import { Accordion } from "../components/Accordion";
import { PageHead } from "../components/PageHead";
import { ButtonLink } from "../components/ui";
import { faqGroups } from "../data/faq";

export const FaqPage = () => (
  <>
    <PageHead label="FAQ" title="Ask before 05:50. We are clearer then." lead="The things people whisper to us at the gate, answered at normal volume.">
      <ButtonLink to="/contact" tone="ink">
        Ask something else
      </ButtonLink>
    </PageHead>
    <section className="pb-18 lg:pb-30">
      <div className="wrap flex flex-col gap-16">
        {faqGroups.map((g, i) => (
          <div key={g.id} id={g.id} className="grid scroll-mt-28 gap-6 lg:grid-cols-[300px_1fr] lg:gap-16">
            <h2 className="t-h3">{g.title}</h2>
            <Accordion items={g.items} tone="bg-white" first={i === 0 ? 0 : -1} />
          </div>
        ))}
      </div>
    </section>
  </>
);
