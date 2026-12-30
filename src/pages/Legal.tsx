import { PageHead } from "../components/PageHead";
import type { LegalPage as Page } from "../data/legal";

export const LegalPage = ({ page }: { page: Page }) => (
  <>
    <PageHead label="The small print" title={page.title} lead={page.lead} />
    <section className="pb-18 lg:pb-30">
      <div className="wrap">
        {page.sections.map((s) => (
          <section key={s.title} className="grid gap-3 border-t border-line py-8 lg:grid-cols-[300px_1fr] desk:grid-cols-[400px_1fr] lg:gap-14 desk:gap-24">
            <h2 className="t-item">{s.title}</h2>
            {s.text.map((p) => (
              <p key={p.slice(0, 20)} className="max-w-[720px] text-slate">
                {p}
              </p>
            ))}
          </section>
        ))}
        <p className="t-small border-t border-line pt-6 text-slate">Last changed on 31 December 2026.</p>
      </div>
    </section>
  </>
);
