import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Disc3, GitCommitHorizontal } from 'lucide-react';
import { useLivePresence } from '../hooks/useLivePresence';

export function HeroDesk() {
  const rootRef = useRef<HTMLElement>(null);
  const { github, lanyard } = useLivePresence();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.from('.hero-collage', {
        scale: 0.9,
        opacity: 0,
        duration: 0.9,
        delay: 0.2,
        ease: 'power3.out',
      });

      // Continuous subtle float on stickers
      gsap.to('.hero-float', {
        y: -10,
        rotation: '+=4',
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        stagger: 0.35,
        ease: 'sine.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative overflow-hidden border-b border-white/10 pt-10 pb-16 sm:pt-14 md:pb-24"
    >
      {/* Blue Spray Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-[#2f54eb]/30 blur-[80px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Top micro-meta */}
        <div className="hero-anim mb-10 flex flex-wrap items-center justify-between gap-2 font-mono-spec text-[10px] sm:text-[11px] uppercase tracking-widest text-[#9e9a93]">
          <span className="bg-[#2f54eb] px-2.5 py-0.5 font-bold text-white">DN CLUB</span>
          <span>BHATKAL, INDIA · EST. 2002</span>
          <span className="inline-flex items-center gap-1.5 text-[#f2c94c]">
            <span className="h-2 w-2 rounded-full bg-[#2eb872] animate-pulse" />
            47 TABS OPEN
          </span>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Polaroid + Yellow Club ID + Stickers */}
          <div className="hero-collage relative flex justify-center lg:col-span-5">
            <div className="relative w-[260px] sm:w-[300px]">
              {/* Red Pin Button */}
              <div className="hero-float hidden sm:flex absolute -right-8 -top-6 z-30 h-16 w-16 rotate-12 items-center justify-center rounded-full bg-[#e83e52] p-2 text-center font-mono-spec text-[8px] font-bold uppercase leading-tight text-white shadow-lg">
                SHIPPING SINCE DAY 1
              </div>

              {/* Arctic Monkeys Vinyl Sticker */}
              <img
                src="/assets/stickers/sticker-arctic-monkeys-vinyl.png"
                alt="Vinyl sticker"
                className="hero-float hidden sm:block absolute -left-20 top-6 z-20 w-20 -rotate-12 drop-shadow-xl pointer-events-none"
              />

              {/* Jumping Cat Sticker */}
              <img
                src="/assets/stickers/sticker-jumping-cat.png"
                alt="Jumping cat sticker"
                className="hero-float hidden sm:block absolute -right-14 bottom-12 z-20 w-20 rotate-6 drop-shadow-xl pointer-events-none"
              />

              {/* Yellow Club ID Card */}
              <div className="hidden sm:block absolute -bottom-8 -left-16 z-20 w-48 -rotate-6 rounded-sm border border-black/30 bg-[#f2c94c] p-2.5 text-[#111111] shadow-xl">
                <div className="font-mono-spec text-[8px] font-bold uppercase border-b border-black/20 pb-1 mb-1.5">
                  CLUB IDENTIFICATION
                </div>
                <div className="flex items-center gap-2">
                  <img
                    src="/assets/dhanush/dhanush-childhood-red-plaid.png"
                    alt="Younger Dhanush"
                    className="h-12 w-10 object-cover object-top grayscale border border-black/20"
                  />
                  <div className="font-display text-sm uppercase leading-none">
                    DOIN&apos; COOL THINGS CLUB
                  </div>
                </div>
                <div className="mt-1.5 font-mono-spec text-[8px] font-bold">NO. 001 · VERIFIED</div>
              </div>

              {/* Main Polaroid */}
              <div className="relative z-10 border border-white/15 bg-[#f2efe9] p-3 pb-5 text-[#111111] rotate-2 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                <img
                  src="/assets/dhanush/dhanush-navy-shirt-peace-sign.png"
                  alt="Dhanush Naik"
                  className="h-72 sm:h-80 w-full object-cover object-top"
                />
                <div className="mt-3 flex items-end justify-between px-1">
                  <span className="font-script-plate text-2xl leading-none">Dhanush Naik</span>
                  <span className="font-mono-spec text-[9px] font-bold uppercase">TATSUI.ME</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Bold Simple Intro + Pixel Avatar + Stickers */}
          <div className="relative lg:col-span-7">
            <div className="hero-anim mb-4 flex items-center gap-3">
              <img
                src="/assets/logo.png"
                alt="Dhanush pixel avatar"
                className="h-12 w-12 rounded-full border border-white/25 bg-[#181818] object-cover"
              />
              <span className="rounded-full border border-white/20 bg-[#181818] px-3 py-1 font-mono-spec text-[10px] uppercase tracking-widest text-[#f2c94c]">
                DEVELOPER · DESIGNER · INTERNET KID
              </span>
            </div>

            <h1 className="hero-anim font-display text-6xl sm:text-8xl uppercase leading-[0.9] text-[#f2efe9]">
              DHANUSH
              <br />
              NAIK<span className="text-[#e83e52]">.</span>
            </h1>

            <p className="hero-anim mt-5 max-w-xl text-base sm:text-xl leading-relaxed text-[#f2efe9]/85">
              Part developer, part internet enthusiast, part creative. Building{' '}
              <span className="text-[#f2c94c] font-semibold">Ethereum tooling</span>{' '}
              <img
                src="/assets/stickers/sticker-disco-ball-pink-stars.png"
                alt=""
                className="inline-block h-7 w-7 align-middle -mt-1 mx-0.5 rotate-6"
              />{' '}
              &amp; pixel games by day, cutting{' '}
              <span className="underline decoration-[#e83e52] decoration-2 underline-offset-4">
                posters &amp; video edits
              </span>{' '}
              by night.{' '}
              <img
                src="/assets/stickers/sticker-smiley-face.png"
                alt=""
                className="inline-block h-6 w-6 align-middle -mt-1 -rotate-6"
              />
            </p>

            <div className="hero-anim mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-[#f2efe9] px-6 py-3 font-mono-spec text-xs font-bold uppercase tracking-wider text-[#111111] hover:bg-[#f2c94c] transition-colors"
              >
                EXPLORE BUILDS <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#writing"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-mono-spec text-xs font-bold uppercase tracking-wider text-[#f2efe9] hover:border-[#e83e52] hover:text-[#e83e52] transition-colors"
              >
                READ ESSAYS
              </a>
            </div>

            {/* Live Spotify Now Playing + GitHub Receipt Cards */}
            <div className="hero-anim mt-7 grid gap-3 sm:grid-cols-2 max-w-xl">
              {lanyard?.listeningToSpotify && lanyard.spotify ? (
                <a
                  href={lanyard.spotify.trackUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="card-texture group flex items-center gap-3.5 border border-white/15 p-3 hover:border-[#1DB954]/70 transition-colors"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden border border-white/20">
                    <img
                      src={lanyard.spotify.albumArtUrl}
                      alt={lanyard.spotify.song}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 font-mono-spec text-[9px] font-bold uppercase tracking-widest text-[#1DB954]">
                      <span className="inline-flex items-end gap-0.5 h-2.5">
                        <span className="w-0.5 h-1.5 bg-[#1DB954] animate-pulse" />
                        <span className="w-0.5 h-2.5 bg-[#1DB954] animate-pulse" style={{ animationDelay: '150ms' }} />
                        <span className="w-0.5 h-1 bg-[#1DB954] animate-pulse" style={{ animationDelay: '300ms' }} />
                      </span>
                      NOW PLAYING
                    </div>
                    <div className="mt-0.5 truncate text-sm font-bold text-[#f2efe9]">
                      {lanyard.spotify.song}
                    </div>
                    <div className="truncate font-mono-spec text-[11px] text-[#9e9a93]">
                      {lanyard.spotify.artist}
                    </div>
                  </div>
                </a>
              ) : lanyard ? (
                <div className="card-texture flex items-center gap-3.5 border border-white/15 p-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 bg-[#111111]">
                    <Disc3 className="h-5 w-5 text-[#9e9a93]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 font-mono-spec text-[9px] font-bold uppercase tracking-widest text-[#9e9a93]">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          lanyard.discordStatus === 'online'
                            ? 'bg-[#2eb872]'
                            : lanyard.discordStatus === 'idle'
                            ? 'bg-[#f2c94c]'
                            : lanyard.discordStatus === 'dnd'
                            ? 'bg-[#e83e52]'
                            : 'bg-[#6e6257]'
                        }`}
                      />
                      DISCORD · {lanyard.discordStatus}
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[#f2efe9]">Spotify idle</div>
                    <div className="font-mono-spec text-[11px] text-[#9e9a93]">
                      nothing playing rn
                    </div>
                  </div>
                </div>
              ) : (
                <div className="card-texture flex items-center gap-3.5 border border-white/15 p-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 bg-[#111111]">
                    <Disc3 className="h-5 w-5 text-[#f2c94c] animate-spin" style={{ animationDuration: '6s' }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono-spec text-[9px] font-bold uppercase tracking-widest text-[#f2c94c]">
                      SPOTIFY
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[#f2efe9]">Connecting...</div>
                  </div>
                </div>
              )}

              {github && (
                <a
                  href={github.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="card-texture group flex items-center gap-3.5 border border-white/15 p-3 hover:border-[#f2c94c]/70 transition-colors"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 bg-[#111111] text-[#2eb872]">
                    <GitCommitHorizontal className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 font-mono-spec text-[9px] font-bold uppercase tracking-widest text-[#2eb872]">
                      <span>LAST SHIPPED</span>
                      <span className="text-[#9e9a93]">{github.timeAgo}</span>
                    </div>
                    <div className="mt-0.5 truncate text-sm font-bold text-[#f2efe9] group-hover:text-[#f2c94c] transition-colors">
                      {github.repo}
                    </div>
                    <div className="truncate font-mono-spec text-[11px] text-[#9e9a93]">
                      {github.message}
                    </div>
                  </div>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
