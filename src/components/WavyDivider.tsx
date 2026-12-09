export function WavyDivider() {
  return (
    <div className="relative w-full overflow-hidden py-4 select-none" aria-hidden="true">
      <svg
        viewBox="0 0 1200 110"
        className="w-full h-16 sm:h-24 overflow-visible"
        preserveAspectRatio="none"
      >
        <defs>
          <path
            id="wavePath"
            d="M -40 60 Q 140 12 320 60 T 680 60 T 1040 60 T 1260 60"
          />
        </defs>
        <text className="fill-[var(--paper-ink)] font-serif-editorial text-[26px] sm:text-[32px] tracking-wide">
          <textPath href="#wavePath" startOffset="2%">
            ✦ part developer ✦ part internet enthusiast ✦ part creative with too many tabs open ✦ tatsui.me ✦
          </textPath>
        </text>
      </svg>
    </div>
  );
}
