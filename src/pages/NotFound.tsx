import { ButtonLink, Eyebrow } from "../components/ui";

export const NotFound = () => (
  <section className="wrap flex min-h-[70vh] flex-col items-start justify-center gap-6 py-20">
    <Eyebrow>404</Eyebrow>
    <h1 className="t-h1 max-w-[900px]">Wrong turn at the last junction.</h1>
    <p className="t-lead max-w-[480px] text-slate">This page does not exist or has moved. It happens to everyone in Karura once. The sweeper will take you back.</p>
    <div className="flex flex-wrap gap-3">
      <ButtonLink to="/">Back to the start</ButtonLink>
      <ButtonLink to="/runs" tone="white">
        All runs
      </ButtonLink>
    </div>
  </section>
);
