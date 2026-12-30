import { Link, useParams } from "react-router-dom";
import { Photo } from "../components/Photo";
import { ButtonLink, Eyebrow } from "../components/ui";
import { photo } from "../data/photos";
import { stories, storyBySlug, storyPath } from "../data/stories";
import { NotFound } from "./NotFound";

export function StoryPage() {
  const story = storyBySlug(useParams().slug ?? "");
  if (!story) return <NotFound />;
  const at = stories.indexOf(story);
  const more = [1, 2].map((n) => stories[(at + n) % stories.length]);
  const { width, height } = photo(story.photo);
  const tall = height > width;
  return (
    <>
      <article className="pt-10 pb-18 lg:pt-16 lg:pb-30">
        <header className={`wrap ${tall ? "grid items-end gap-10 lg:grid-cols-[1fr_440px] lg:gap-20" : "flex flex-col gap-10 lg:gap-14"}`}>
          <div className="flex max-w-[900px] flex-col gap-6">
            <Eyebrow>{story.topic}</Eyebrow>
            <h1 className="t-h1 lg:text-[72px]">{story.title}</h1>
            <p className="t-lead max-w-[600px] text-slate">{story.excerpt}</p>
            <p className="t-small text-slate">
              {story.authorSlug ? (
                <Link to={`/captains/${story.authorSlug}`} className="prose-link">
                  {story.author}
                </Link>
              ) : (
                story.author
              )}{" "}
              · {story.date} · {story.minutes} minutes
            </p>
          </div>
          <div data-scale className={`relative w-full overflow-hidden rounded-panel bg-line ${tall ? "aspect-[4/5] max-lg:max-h-[560px]" : "aspect-[4/3] sm:aspect-[16/9] lg:max-h-[640px]"}`}>
            <Photo name={story.photo} priority alt={story.alt} sizes={tall ? "(width >= 1024px) 440px, 100vw" : "(width >= 1366px) 1320px, 100vw"} />
          </div>
        </header>
        <div className="wrap mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[1fr_680px_1fr] lg:gap-10">
          <div className="t-lead flex flex-col gap-10 lg:col-start-2">
            {story.sections.map((s) => (
              <section key={s.text[0].slice(0, 24)} className="flex flex-col gap-4">
                {s.title && <h2 className="t-title">{s.title}</h2>}
                {s.text.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </section>
            ))}
            <blockquote className="t-h3 border-l-4 border-blue pl-6">“{story.quote}”</blockquote>
            <ButtonLink to={story.link.to} className="self-start max-sm:w-full max-sm:justify-between max-sm:whitespace-normal!">
              {story.link.label}
            </ButtonLink>
            <p className="t-small text-slate">An invented story for a concept club.</p>
          </div>
        </div>
      </article>
      <section className="section-y bg-white">
        <div className="wrap flex flex-col gap-8">
          <h2 className="t-h3">Two more for the ride home</h2>
          <ul className="grid gap-5 md:grid-cols-2">
            {more.map((s) => (
              <li key={s.slug}>
                <Link to={storyPath(s)} className="grid h-full grid-cols-[112px_1fr] items-center gap-5 rounded-card bg-fog p-3 pr-6 transition-colors duration-300 hover:bg-sky sm:grid-cols-[210px_1fr]">
                  <span className="relative aspect-[5/4] overflow-hidden rounded-item">
                    <Photo name={s.photo} alt={s.alt} sizes="280px" />
                  </span>
                  <span>
                    <span className="t-small block text-slate">{s.topic}</span>
                    <span className="t-item mt-1 block">{s.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
