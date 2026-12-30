import { Schedule, useWeek, WeekTabs } from "../components/Schedule";
import { SectionHead } from "../components/ui";

export function WeeklyRuns() {
  const week = useWeek();
  return (
    <section data-section="04" className="section-y">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <SectionHead
          label="01 / Weekly runs"
          title={
            <>
              Four runs a week.
              <br />
              Pick one, just show up.
            </>
          }
        >
          <p className="t-lead text-slate">Every run starts on time, with a captain at the front and a sweeper at the back.</p>
          <div className="flex lg:justify-end">
            <WeekTabs {...week} />
          </div>
        </SectionHead>
        <Schedule slot={week.slot} />
      </div>
    </section>
  );
}
