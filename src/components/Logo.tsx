import { Link } from "react-router-dom";

/** The running line of the logo tile, drawn as in the design. */
export const LogoMark = ({ className = "size-9 rounded-[10px]" }: { className?: string }) => (
  <span aria-hidden="true" className={`grid shrink-0 place-items-center bg-blue text-white ${className}`}>
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12L5.5 6L8.5 10L11 4L14 12" />
    </svg>
  </span>
);

export const Logo = ({ className = "", tag = "text-slate" }: { className?: string; tag?: string }) => (
  <Link to="/" aria-label="mbio run club, home" className={`flex items-center gap-2 ${className}`}>
    <LogoMark />
    <span className="text-[24px] leading-[1.12] font-semibold tracking-[-0.04em]">mbio</span>
    <span className={`t-small font-medium ${tag}`}>run club</span>
  </Link>
);
