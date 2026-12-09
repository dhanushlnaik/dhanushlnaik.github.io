import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, X } from 'lucide-react';
import { DEV_PROJECTS, type DevProject } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function FolderProjects() {
  const [selected, setSelected] = useState<DevProject | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.build-card', {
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
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  useEffect(() => {
    const dialog = dialogRef.current;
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
      id="work"
      ref={sectionRef}
      className="relative border-b border-white/10 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-4">
          <div>
            <span className="font-mono-spec text-[11px] font-bold uppercase tracking-widest text-[#e83e52]">
              01 // SELECTED BUILDS
            </span>
            <h2 className="mt-1 font-display text-5xl sm:text-7xl uppercase leading-none text-[#f2efe9]">
              THINGS I BUILT
            </h2>
          </div>
          <span className="font-mono-spec text-xs text-[#9e9a93]">
            CLICK ANY CARD FOR SPECS →
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DEV_PROJECTS.map((proj, idx) => {
            const badgeBg =
              idx === 0 ? '#f2c94c' : idx === 1 ? '#e83e52' : idx === 2 ? '#2f54eb' : '#f4b8c8';
            const badgeText = idx === 1 || idx === 2 ? '#ffffff' : '#111111';

            return (
              <article
                key={proj.id}
                onClick={() => setSelected(proj)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(proj);
                  }
                }}
                className="build-card group flex flex-col justify-between border border-white/15 bg-[#191919] p-5 cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:border-[#f2c94c]/60"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 font-mono-spec text-[10px] font-bold uppercase">
                    <span
                      className="px-2 py-0.5"
                      style={{ backgroundColor: badgeBg, color: badgeText }}
                    >
                      {proj.num} · {proj.category}
                    </span>
                    <span className="text-[#9e9a93]">{proj.year}</span>
                  </div>

                  <div className="overflow-hidden border border-white/10 bg-[#111111] mb-4">
                    <img
                      src={proj.previewImage}
                      alt={proj.title}
                      className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="font-display text-4xl uppercase leading-none text-[#f2efe9] mb-2">
                    {proj.title}
                  </h3>
                  <p className="text-sm leading-snug text-[#9e9a93] mb-5">{proj.tagline}</p>
                </div>

                <div className="border-t border-white/10 pt-3 flex items-center justify-between font-mono-spec text-[10px] font-bold uppercase text-[#f2efe9]">
                  <span className="text-[#9e9a93]">{proj.stack.slice(0, 3).join(' · ')}</span>
                  <span className="inline-flex items-center gap-1 text-[#f2c94c]">
                    OPEN <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="project-dialog-title"
        onClose={() => setSelected(null)}
        className="w-full"
      >
        {selected && (
          <div className="border border-white/20 bg-[#161616] text-[#f2efe9] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-4 mb-5">
              <div>
                <span className="font-mono-spec text-[11px] font-bold uppercase tracking-widest text-[#e83e52]">
                  NO. {selected.num} · {selected.category} · {selected.year}
                </span>
                <h1 id="project-dialog-title" className="mt-1 font-display text-5xl uppercase leading-none">
                  {selected.title}
                </h1>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Close project details"
                className="border border-white/25 p-2 hover:bg-[#f2efe9] hover:text-[#111111] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <img
              src={selected.previewImage}
              alt={selected.title}
              className="mb-5 h-52 w-full object-cover border border-white/15"
            />

            <p className="text-base leading-relaxed text-[#f2efe9]/90 mb-5">{selected.summary}</p>

            <ul className="space-y-2 mb-6 text-sm text-[#9e9a93]">
              {selected.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="text-[#f2c94c] font-bold">✦</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {selected.stack.map((s) => (
                  <span
                    key={s}
                    className="border border-white/20 bg-[#111111] px-2.5 py-0.5 font-mono-spec text-[11px]"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 border border-white/30 px-3 py-2 font-mono-spec text-xs font-bold uppercase hover:border-[#f2c94c] hover:text-[#f2c94c]"
                  >
                    CODE <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#e83e52] px-4 py-2 font-mono-spec text-xs font-bold uppercase text-white"
                  >
                    LIVE SITE <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
