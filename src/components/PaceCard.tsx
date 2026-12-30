import { Link } from "react-router-dom";
import { groupPath, type Group } from "../data/groups";
import { Photo } from "./Photo";
import { Chip, DotMark } from "./ui";

export const PaceCard = ({ group, className = "" }: { group: Group; className?: string }) => (
  <Link to={groupPath(group)} data-scale className={`group relative block h-[460px] overflow-hidden rounded-card bg-[#aeb6c2] text-white ${className}`}>
    <Photo name={group.photo} alt={group.alt} sizes="(width >= 1366px) 315px, (width >= 768px) 46vw, 78vw" position="" className="lg:max-desk:object-[50%_5%]" />
    <span aria-hidden="true" className="shade-card absolute inset-0" />
    <span className="absolute top-5 left-5">
      <Chip>
        <DotMark dot={group.dot} />
        {group.name}
      </Chip>
    </span>
    <span className="absolute bottom-6 left-6 flex flex-col gap-1">
      <span className="flex items-end gap-1.5">
        <span className="text-[56px] leading-[1.12] font-semibold tracking-[-0.04em]">{group.pace}</span>
        <span className="pb-1.5 leading-[1.4] font-medium">/km</span>
      </span>
      <span className="t-small text-[#d5d9e0]">{group.captain}</span>
    </span>
  </Link>
);
