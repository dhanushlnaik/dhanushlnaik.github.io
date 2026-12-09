import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { CREATIVE_PIECES, VIDEO_FEATURE, type CreativePiece } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function CreativeGallery() {
  const [activePiece, setActivePiece] = useState<CreativePiece | null>(null);
  const [showVideoEmbed, setShowVideoEmbed] = useState(false);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.poster-frame', {
        y: 28,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 92%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (activePiece && !dialog.open) dialog.showModal();
    if (!activePiece && dialog.open) dialog.close();
  }, [activePiece]);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    const onClick = (e: MouseEvent) => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
        dialog.close();
      }
    };
    dialog.addEventListener('click', onClick);
    return () => dialog.removeEventListener('click', onClick);
  }, []);

  return (
    <section
      id="creative"
      ref={sectionRef}
      className="relative border-b border-white/10 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-4">
          <div className="flex items-center gap-4">
            <img
              src="/assets/stickers/sticker-doge-peeking.png"
              alt="Doge peeking sticker"
              className="hidden sm:block h-14 w-14 object-contain -rotate-6"
            />
            <div>
              <span className="font-mono-spec text-[11px] font-bold uppercase tracking-widest text-[#f2c94c]">
                02 // POSTERS, ALBUM ART &amp; VIDEO
              </span>
              <h2 className="mt-1 font-display text-5xl sm:text-7xl uppercase leading-none text-[#f2efe9]">
                VISUAL ARCHIVE
              </h2>
            </div>
          </div>
          <span className="font-mono-spec text-xs text-[#9e9a93]">
            CLICK ANY FRAME TO ZOOM ↗
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CREATIVE_PIECES.map((piece) => (
            <figure
              key={piece.id}
              onClick={() => setActivePiece(piece)}
              className="poster-frame group relative cursor-pointer border border-white/15 bg-[#191919] p-3 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e83e52]/70"
            >
              <div className="relative overflow-hidden bg-[#111111]">
                <img
                  src={piece.image}
                  alt={piece.title}
                  className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-black/30 bg-[#f2efe9] px-4 py-0.5 shadow-md">
                  <span className="font-script-plate text-xl text-[#111111]">{piece.title}</span>
                </div>
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between font-mono-spec text-[10px] font-bold uppercase">
                <span className="text-[#f2c94c]">{piece.kind}</span>
                <span className="text-[#9e9a93]">{piece.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Embedded Video Edit Card */}
        <div className="poster-frame mt-8 border border-white/15 bg-[#191919] p-5 sm:p-6 text-[#f2efe9]">
          {showVideoEmbed ? (
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono-spec text-[10px] font-bold uppercase tracking-widest text-[#f2c94c]">
                    NOW PLAYING · {VIDEO_FEATURE.tools}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl uppercase leading-none mt-0.5">
                    {VIDEO_FEATURE.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={VIDEO_FEATURE.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/25 px-3.5 py-1.5 font-mono-spec text-[10px] font-bold uppercase hover:border-[#f2c94c] hover:text-[#f2c94c]"
                  >
                    YOUTUBE <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowVideoEmbed(false)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#e83e52] px-3.5 py-1.5 font-mono-spec text-[10px] font-bold uppercase text-white cursor-pointer"
                  >
                    CLOSE <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="aspect-video w-full overflow-hidden border border-white/15 bg-black">
                <iframe
                  src="https://www.youtube.com/embed/jI6S4UjSmWI?autoplay=1"
                  title={VIDEO_FEATURE.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          ) : (
            <div className="group flex flex-col sm:flex-row items-center justify-between gap-6">
              <div
                onClick={() => setShowVideoEmbed(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setShowVideoEmbed(true);
                  }
                }}
                className="flex flex-col sm:flex-row items-center gap-5 cursor-pointer"
              >
                <div className="relative h-28 w-48 shrink-0 overflow-hidden border border-white/20 bg-black">
                  <img
                    src={VIDEO_FEATURE.thumbnail}
                    alt={VIDEO_FEATURE.title}
                    className="h-full w-full object-cover opacity-85 group-hover:scale-105 transition-transform"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <Play className="h-8 w-8 fill-[#f2c94c] text-[#f2c94c]" />
                  </span>
                </div>
                <div className="text-center sm:text-left">
                  <span className="font-mono-spec text-[10px] font-bold uppercase tracking-widest text-[#f2c94c]">
                    VIDEO EDIT · {VIDEO_FEATURE.tools}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl uppercase leading-none mt-1">
                    {VIDEO_FEATURE.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#9e9a93]">{VIDEO_FEATURE.caption}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowVideoEmbed(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#e83e52] px-5 py-2.5 font-mono-spec text-xs font-bold uppercase text-white cursor-pointer hover:bg-[#f2c94c] hover:text-[#111111] transition-colors"
                >
                  <Play className="h-3.5 w-3.5 fill-current" /> PLAY INLINE
                </button>
                <a
                  href={VIDEO_FEATURE.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open video on YouTube"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 p-2.5 text-[#f2efe9] hover:border-[#f2c94c] hover:text-[#f2c94c] transition-colors"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      <dialog
        ref={lightboxRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="lightbox-title"
        onClose={() => setActivePiece(null)}
        className="w-full"
      >
        {activePiece && (
          <div className="border border-white/20 bg-[#161616] p-4 sm:p-6 text-[#f2efe9] shadow-2xl">
            <div className="mb-3 flex items-center justify-between gap-4 border-b border-white/15 pb-3">
              <div>
                <span className="font-mono-spec text-[10px] font-bold uppercase text-[#f2c94c]">
                  {activePiece.kind}
                </span>
                <h1 id="lightbox-title" className="font-display text-3xl uppercase">
                  {activePiece.title}
                </h1>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => lightboxRef.current?.close()}
                aria-label="Close artwork preview"
                className="border border-white/25 p-2 hover:bg-[#f2efe9] hover:text-[#111111] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={activePiece.image}
              alt={activePiece.title}
              className="mx-auto max-h-[65vh] w-auto border border-white/15 object-contain"
            />
            <p className="mt-3 font-mono-spec text-xs text-[#9e9a93]">{activePiece.caption}</p>
          </div>
        )}
      </dialog>
    </section>
  );
}
