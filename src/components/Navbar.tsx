import { useState } from 'react';
import { Cat, FileText, Fingerprint, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { playClickSound } from '../utils/soundFx';

const NAV_LINKS = [
  { href: '#about', label: 'ABOUT' },
  { href: '#work', label: 'BUILDS' },
  { href: '#creative', label: 'VISUALS' },
  { href: '#writing', label: 'WRITING' },
  { href: '#playground', label: 'TOYS' },
  { href: '#cinema', label: 'CINEMA' },
];

export function Navbar({
  onNavigateHome,
  onOpenClub,
  onOpenResume,
  catEnabled,
  onToggleCat,
  soundEnabled,
  onToggleSound,
}: {
  onNavigateHome?: (targetHash?: string) => void;
  onOpenClub: () => void;
  onOpenResume: () => void;
  catEnabled: boolean;
  onToggleCat: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}) {
  const [open, setOpen] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    playClickSound();
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(href);
    }
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#111111]/90 backdrop-blur-md border-b border-white/10 print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-10">
        <a
          href="#hero"
          onClick={(e) => handleNav(e, '#hero')}
          className="flex items-center gap-2.5 shrink-0"
        >
          <img
            src="/assets/logo.png"
            alt="Dhanush pixel logo"
            className="h-8 w-8 rounded-full border border-white/25 bg-[#181818] object-cover"
          />
          <span className="font-mono-spec text-xs font-bold tracking-widest uppercase text-[#f2efe9]">
            TATSUI.ME
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-5">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleNav(e, l.href)}
              className="font-mono-spec text-[11px] tracking-widest uppercase text-[#9e9a93] hover:text-[#f2c94c] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              playClickSound();
              onOpenResume();
            }}
            className="font-mono-spec text-[11px] tracking-widest uppercase text-[#9e9a93] hover:text-[#f2c94c] transition-colors cursor-pointer"
          >
            RESUME
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleCat}
            aria-label={catEnabled ? 'Hide pixel cat' : 'Show pixel cat'}
            title={catEnabled ? 'Hide pixel cat' : 'Summon pixel cat'}
            className={`hidden md:inline-flex items-center justify-center rounded-full border p-1.5 cursor-pointer transition-colors ${
              catEnabled
                ? 'border-[#f2c94c] text-[#f2c94c]'
                : 'border-white/20 text-[#9e9a93] hover:text-[#f2efe9]'
            }`}
          >
            <Cat className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundEnabled ? 'Sound FX On' : 'Sound FX Off'}
            className={`inline-flex items-center justify-center rounded-full border p-1.5 cursor-pointer transition-colors ${
              soundEnabled
                ? 'border-[#e83e52]/70 text-[#e83e52]'
                : 'border-white/20 text-[#9e9a93] hover:text-[#f2efe9]'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => {
              playClickSound();
              setOpen(false);
              onOpenClub();
            }}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#f2c94c] px-3.5 py-1.5 font-mono-spec text-[10px] font-bold uppercase tracking-widest text-[#111111] hover:bg-[#f2efe9] transition-colors cursor-pointer"
          >
            <Fingerprint className="h-3.5 w-3.5" /> SIGN BOOK
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="lg:hidden border border-white/25 p-1.5 text-[#f2efe9] cursor-pointer"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="lg:hidden border-t border-white/10 bg-[#161616] px-5 py-4"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleNav(e, l.href)}
                className="border border-white/15 px-3 py-2.5 font-mono-spec text-xs tracking-wider text-[#f2efe9]"
              >
                {l.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                playClickSound();
                setOpen(false);
                onOpenResume();
              }}
              className="flex items-center gap-1.5 border border-white/15 px-3 py-2.5 text-left font-mono-spec text-xs tracking-wider text-[#f2efe9] cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5 text-[#f2c94c]" /> RESUME
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setOpen(false);
              onOpenClub();
            }}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#f2c94c] py-2.5 font-mono-spec text-xs font-bold uppercase tracking-widest text-[#111111] cursor-pointer"
          >
            <Fingerprint className="h-4 w-4" /> SIGN THE CLUB BOOK
          </button>
        </nav>
      )}
    </header>
  );
}
