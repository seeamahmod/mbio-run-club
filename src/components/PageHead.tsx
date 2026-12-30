import type { ReactNode } from "react";
import { Eyebrow } from "./ui";

/** Opening of an overview page: one large line on the left, a short text and room for controls on the right. */
export const PageHead = ({ label, title, lead, children, className = "" }: { label: string; title: ReactNode; lead?: string; children?: ReactNode; className?: string }) => (
  <section className={`pt-10 pb-10 lg:pt-16 lg:pb-14 ${className}`}>
    <div className="wrap flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-12">
      <div className="flex max-w-[860px] flex-col gap-5">
        <Eyebrow>{label}</Eyebrow>
        <h1 className="t-h1">{title}</h1>
      </div>
      <div className="flex w-full max-w-[520px] flex-col items-start gap-6 lg:w-[340px] lg:shrink-0 desk:w-[400px] lg:pb-2">
        {lead && <p className="t-lead text-slate">{lead}</p>}
        {children}
      </div>
    </div>
  </section>
);
