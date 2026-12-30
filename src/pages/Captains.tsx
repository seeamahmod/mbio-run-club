import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ButtonLink, ConceptNote } from "../components/ui";
import { captainPath, captains } from "../data/captains";

export const CaptainsPage = () => (
  <>
    <PageHead label="Captains" title="Eight people who get up before you." lead="They know the way, the weather and your name by the second week. None of them is paid. All of them have opinions about chai." />
    <section className="pb-18 lg:pb-30">
      <div className="wrap flex flex-col gap-12">
        <ul data-stagger className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {captains.map((c) => (
            <li key={c.slug}>
              <Link to={captainPath(c.slug)} className="group block">
                <span data-scale className="relative block aspect-[4/5] overflow-hidden rounded-card bg-line">
                  <Photo name={c.photo} alt={c.alt} sizes="(width >= 1024px) 315px, (width >= 640px) 48vw, 100vw" />
                </span>
                <span className="t-item mt-5 block">{c.name}</span>
                <span className="block text-slate">{c.role}</span>
                <span className="mt-2 block">{c.line}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <ConceptNote>The captains are characters in a design concept. Names, ages and stories are invented, and the photos show models or generated people.</ConceptNote>
          <ButtonLink to="/volunteer" tone="ink">
            Become number nine
          </ButtonLink>
        </div>
      </div>
    </section>
  </>
);
