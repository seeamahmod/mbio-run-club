import { Link } from "react-router-dom";
import { runPath, type Run } from "../data/runs";
import { Chip, Circle, PaceChip } from "./ui";

/** One line of the schedule. The whole row is the link and turns blue on hover or keyboard focus. */
export const RunRow = ({ run }: { run: Run }) => (
  <Link
    to={runPath(run)}
    className="group/row grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 rounded-row bg-white p-4 inset-ring-2 inset-ring-transparent transition-shadow duration-300 hover:shadow-[0_12px_32px_rgb(13_15_26/0.07)] hover:inset-ring-blue/30 focus-visible:inset-ring-blue/30 lg:flex lg:gap-5 desk:gap-8"
  >
    <span className="flex size-16 flex-col items-center justify-center rounded-tile bg-fog transition-colors duration-300 group-hover/row:bg-blue group-hover/row:text-white group-focus-visible/row:bg-blue group-focus-visible/row:text-white sm:size-20">
      <span className="t-tiny font-medium text-slate uppercase transition-colors duration-300 group-hover/row:text-sky group-focus-visible/row:text-sky">{run.day}</span>
      <span className="text-[22px] leading-[1.12] font-semibold tracking-[-0.03em] sm:text-[28px]">{run.date}</span>
    </span>
    <span className="t-item max-lg:hidden">{run.time}</span>
    <span className="flex min-w-0 grow flex-col gap-0.5">
      <span className="t-item max-sm:text-[18px] max-sm:leading-[1.3]">{run.title}</span>
      <span className="text-slate">
        <span className="font-semibold text-ink lg:hidden">{run.time} · </span>
        {run.detail}
      </span>
    </span>
    <Circle className="size-11 bg-ink text-white transition-colors duration-300 group-hover/row:bg-blue group-focus-visible/row:bg-blue max-lg:order-none lg:order-last lg:size-12" />
    <span className="flex flex-wrap items-center gap-1.5 max-lg:col-span-3 lg:flex-nowrap lg:gap-5 desk:gap-8">
      <span className="flex flex-wrap gap-1.5 lg:flex-nowrap">
        {run.chips.map((c) => (
          <PaceChip key={c.pace} {...c} />
        ))}
      </span>
      <Chip className="bg-fog text-ink transition-colors duration-300 group-hover/row:bg-sky group-hover/row:text-blue group-focus-visible/row:bg-sky group-focus-visible/row:text-blue">{run.spots}</Chip>
    </span>
  </Link>
);
