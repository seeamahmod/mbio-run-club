import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import { dots, type Dot } from "../data/groups";
import { ArrowUpRightIcon, CheckIcon } from "./icons";

const tones = {
  blue: { pill: "bg-blue text-white", circle: "bg-white text-blue" },
  white: { pill: "bg-white text-ink", circle: "bg-ink text-white" },
  ink: { pill: "bg-ink text-white", circle: "bg-white text-ink" },
  fog: { pill: "bg-fog text-ink", circle: "bg-ink text-white" },
};
export type Tone = keyof typeof tones;

const pill = (tone: Tone, className: string) =>
  `group/btn inline-flex h-13 max-w-full shrink-0 items-center gap-4 rounded-full pr-1.5 pl-6 leading-[1.2] font-semibold whitespace-nowrap ${tones[tone].pill} ${className}`;

const arrow = "transition-transform duration-300 ease-out-soft";

/** The round arrow of the design. */
export const Circle = ({ className = "size-10 bg-white text-blue", children }: { className?: string; children?: ReactNode }) => (
  <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full ${className}`}>
    {children ?? <ArrowUpRightIcon size={16} className={`${arrow} group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5`} />}
  </span>
);

type Shared = { tone?: Tone; className?: string };

export const ButtonLink = ({ tone = "blue", className = "", children, ...rest }: LinkProps & Shared) => (
  <Link className={pill(tone, className)} {...rest}>
    {children}
    <Circle className={`size-10 ${tones[tone].circle}`} />
  </Link>
);

export const Button = ({ tone = "blue", className = "", children, type = "button", ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & Shared) => (
  <button type={type} className={pill(tone, className)} {...rest}>
    {children}
    <Circle className={`size-10 ${tones[tone].circle}`} />
  </button>
);

/** Quiet button for going back, resetting and similar small steps. */
export const QuietButton = ({ className = "", type = "button", ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button type={type} className={`inline-flex h-13 items-center justify-center rounded-full border border-current/20 px-6 font-semibold transition-colors duration-300 hover:border-current/60 ${className}`} {...rest} />
);

/** Small label with the blue square. */
export const Eyebrow = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`t-small flex items-center gap-2.5 font-medium ${className}`}>
    <span aria-hidden="true" className="size-2.5 shrink-0 rounded-[2px] bg-blue" />
    {children}
  </p>
);

/** Section heading of the design: label and title on the left, a 400px column on the right. */
export const SectionHead = ({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) => (
  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-10">
    <div className="flex max-w-[760px] flex-col gap-5">
      <Eyebrow>{label}</Eyebrow>
      <h2 className="t-h2 text-balance">{title}</h2>
    </div>
    {children && <div className="flex w-full max-w-[520px] flex-col gap-6 lg:w-[340px] lg:shrink-0 desk:w-[400px]">{children}</div>}
  </div>
);

export const Chip = ({ children, className = "bg-white text-ink" }: { children: ReactNode; className?: string }) => (
  <span className={`t-tiny inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium whitespace-nowrap ${className}`}>{children}</span>
);

export const DotMark = ({ dot }: { dot: Dot }) => <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${dots[dot]}`} />;

export const PaceChip = ({ pace, dot }: { pace: string; dot: Dot }) => (
  <Chip className="border border-line text-ink">
    <DotMark dot={dot} />
    {pace} /km
  </Chip>
);

export const Checklist = ({ items, tone = "text-blue", className = "gap-3.5" }: { items: readonly string[]; tone?: string; className?: string }) => (
  <ul className={`flex flex-col ${className}`}>
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <CheckIcon size={14} strokeWidth={1.7} className={`mt-[5px] ml-px shrink-0 ${tone}`} />
        {item}
      </li>
    ))}
  </ul>
);

export type Fact = { label: string; value: string };

export const FactList = ({ facts, className = "" }: { facts: readonly Fact[]; className?: string }) => (
  <dl className={`border-t border-line ${className}`}>
    {facts.map((f) => (
      <div key={f.label} className="flex justify-between gap-6 border-b border-line py-4">
        <dt className="shrink-0 text-slate">{f.label}</dt>
        <dd className="text-right font-semibold">{f.value}</dd>
      </div>
    ))}
  </dl>
);

/** Says plainly that people, dates or figures on the page are invented. */
export const ConceptNote = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`t-small max-w-[640px] border-l-2 border-blue pl-4 text-slate ${className}`}>{children}</p>
);

/** Text link with an arrow, for the end of a card or a paragraph. */
export const MoreLink = ({ className = "", children, ...rest }: LinkProps & { className?: string }) => (
  <Link className={`group/btn inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold ${className}`} {...rest}>
    {children}
    <ArrowUpRightIcon size={16} className={`shrink-0 ${arrow} group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5`} />
  </Link>
);
