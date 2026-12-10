export function GlobeMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#0A1C44" stroke="#E4BE4A" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="9.5" fill="none" stroke="#F8E7B0" strokeWidth="1.2" />
      <ellipse cx="24" cy="24" rx="4.2" ry="9.5" fill="none" stroke="#F8E7B0" strokeWidth="1.1" />
      <path d="M14.5 24h19M16.5 19.2h15M16.5 28.8h15" stroke="#F8E7B0" strokeWidth="1" />
      <path d="M30 7.5c8 3.6 12 9.2 12 16" fill="none" stroke="#E4BE4A" strokeWidth="2" strokeLinecap="round" />
      <path d="M39.2 14.2 43 22.6 33.6 21.2Z" fill="#E4BE4A" />
    </svg>
  );
}

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const title = tone === "light" ? "text-white" : "text-navy-950";
  const sub = tone === "light" ? "text-gold-300" : "text-gold-800";
  return (
    <span className="flex items-center gap-3">
      <GlobeMark />
      <span className="leading-none">
        <span className={`block text-[1.02rem] font-semibold tracking-[0.16em] ${title}`}>EXPLOZA</span>
        <span className={`mt-1 block text-[0.62rem] font-medium tracking-[0.18em] ${sub}`}>TRAVEL & LEISURE</span>
      </span>
    </span>
  );
}
