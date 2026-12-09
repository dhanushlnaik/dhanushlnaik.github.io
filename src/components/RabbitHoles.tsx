import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Disc3, Film, Terminal } from 'lucide-react';
import { RABBIT_HOLES } from '../data/portfolioData';

export function RabbitHoles() {
  const [closedTabs, setClosedTabs] = useState<string[]>([]);

  const toggleTab = (tab: string) => {
    setClosedTabs((prev) =>
      prev.includes(tab) ? prev.filter((t) => t !== tab) : [...prev, tab]
    );
  };

  return (
    <section id="rabbitholes" className="relative overflow-hidden border-b border-[var(--paper-ink)]/15 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-block border border-[var(--paper-ink)]/25 bg-[#e7dce6] px-3 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-widest text-[#1a1817] mb-3">
              THE JUNK DRAWER // SPOTIFY · LETTERBOXD · TABS
            </span>
            <h2 className="font-serif-editorial text-4xl sm:text-6xl leading-none">
              Pop culture &amp; <span className="italic text-[#b8332a]">rabbit holes</span>
            </h2>
          </div>
          <p className="max-w-sm font-hand text-xl text-[var(--paper-muted)]">
            what’s on repeat, what i’m watching &amp; tabs i refuse to close.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Card 1: Spotify Heavy Rotation */}
          <motion.div
            whileHover={{ y: -4 }}
            className="relative border border-[var(--paper-ink)]/20 bg-[var(--paper-card)] p-6 lg:col-span-4"
            style={{ boxShadow: '0 8px 22px rgba(26, 24, 23, 0.06)' }}
          >
            <img
              src="/assets/stickers/sticker-arctic-monkeys-vinyl.png"
              alt="Vinyl sticker"
              className="absolute -right-2 sm:-right-4 -bottom-6 w-16 rotate-12 drop-shadow-md pointer-events-none"
            />
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-[#1DB954]">
                <Disc3 className="h-4 w-4 animate-spin" style={{ animationDuration: '8s' }} />
                SPOTIFY · ON REPEAT
              </span>
              <a
                href={RABBIT_HOLES.spotify.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 font-mono-tech text-[10px] text-[var(--paper-muted)] hover:text-[var(--paper-ink)]"
              >
                OPEN <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
            <ul className="space-y-3">
              {RABBIT_HOLES.spotify.tracks.map((m) => (
                <li
                  key={m.title}
                  className="border-b border-dashed border-[var(--paper-ink)]/20 pb-2.5 last:border-b-0"
                >
                  <div className="font-serif-editorial text-2xl leading-tight">{m.title}</div>
                  <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--paper-muted)]">
                    <span>{m.artist}</span>
                    <span className="italic">{m.vibe}</span>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Card 2: Letterboxd Favorites */}
          <motion.div
            whileHover={{ y: -4 }}
            className="relative border border-[var(--paper-ink)]/20 bg-[#ffffff] p-6 text-[#1a1817] lg:col-span-4"
            style={{ boxShadow: '0 8px 22px rgba(26, 24, 23, 0.06)' }}
          >
            <img
              src="/assets/stickers/sticker-camera-hand-halftone.png"
              alt="Camera sticker"
              className="absolute -right-2 sm:-right-4 -bottom-5 w-16 sm:w-20 -rotate-12 drop-shadow-md pointer-events-none"
            />
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-[#b8332a]">
                <Film className="h-4 w-4" />
                LETTERBOXD · 4 FAVORITES
              </span>
              <a
                href={RABBIT_HOLES.letterboxd.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 font-mono-tech text-[10px] text-[#6b6560] hover:text-[#1a1817]"
              >
                PROFILE <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
            <div className="space-y-3">
              {RABBIT_HOLES.letterboxd.favorites.map((w) => (
                <div
                  key={w.title}
                  className="border border-dashed border-[#1a1817]/25 bg-[#faf6ef] p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm">{w.title}</span>
                    <span className="rounded-sm bg-[#1a1817] px-1.5 py-0.5 font-mono-tech text-[10px] font-bold text-[#f7f4ed]">
                      {w.year}
                    </span>
                  </div>
                  <p className="mt-1 font-hand text-lg leading-tight text-[#b8332a]">{w.note}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Interactive "Too Many Tabs Open" */}
          <motion.div
            whileHover={{ y: -4 }}
            className="relative border border-[var(--paper-ink)]/20 bg-[#1a1817] p-6 text-[#f7f4ed] lg:col-span-4"
            style={{ boxShadow: '0 8px 22px rgba(26, 24, 23, 0.1)' }}
          >
            <img
              src="/assets/stickers/sticker-black-cat-loading.png"
              alt="Loading cat sticker"
              className="absolute -right-2 sm:-right-4 -top-7 w-16 rotate-6 drop-shadow-md pointer-events-none"
            />
            <div className="mb-4 flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-[#f2c94c]">
              <Terminal className="h-4 w-4" />
              OPEN TABS ({RABBIT_HOLES.tabsOpen.length - closedTabs.length})
            </div>
            <p className="mb-3 font-hand text-lg text-white/75">
              click a tab to close it (i’ll reopen it in 5 mins):
            </p>
            <div className="space-y-2">
              {RABBIT_HOLES.tabsOpen.map((tab) => {
                const isClosed = closedTabs.includes(tab);
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => toggleTab(tab)}
                    className={`flex w-full items-center justify-between gap-2 rounded-sm border px-3 py-2 text-left font-mono-tech text-xs transition-all cursor-pointer ${
                      isClosed
                        ? 'border-white/15 bg-white/5 text-white/40 line-through'
                        : 'border-white/30 bg-white/10 text-white hover:border-[#f2c94c]'
                    }`}
                  >
                    <span className="truncate">{tab}</span>
                    {isClosed ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#2eb872]" />
                    ) : (
                      <span className="text-[10px] text-[#f2c94c]">×</span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
