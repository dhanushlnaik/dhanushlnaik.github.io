import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Film } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface LetterboxdFilm {
  title: string;
  year: string;
  rating: number | null;
  watchedDate: string;
  link: string;
  poster: string;
  review: string;
}

function renderStars(rating: number | null): string {
  if (!rating) return '';
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? '½' : '';
  return '★'.repeat(full) + half;
}

export function LetterboxdShelf() {
  const [films, setFilms] = useState<LetterboxdFilm[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    fetch('/letterboxd.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { films?: LetterboxdFilm[] } | null) => {
        if (data?.films) setFilms(data.films.slice(0, 6));
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (films.length === 0) return;
    const ctx = gsap.context(() => {
      gsap.from('.film-card', {
        y: 26,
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
  }, [films.length]);

  if (films.length === 0) return null;

  return (
    <section
      id="cinema"
      ref={sectionRef}
      className="relative border-b border-white/10 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-4">
          <div>
            <span className="font-mono-spec text-[11px] font-bold uppercase tracking-widest text-[#e83e52]">
              05 // LETTERBOXD DIARY (@TATSUIK)
            </span>
            <h2 className="mt-1 font-display text-5xl sm:text-7xl uppercase leading-none text-[#f2efe9]">
              RECENTLY WATCHED
            </h2>
          </div>

          <a
            href="https://letterboxd.com/tatsuik/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 font-mono-spec text-[11px] font-bold uppercase text-[#f2efe9] hover:border-[#f2c94c] hover:text-[#f2c94c] transition-colors"
          >
            <Film className="h-3.5 w-3.5 text-[#f2c94c]" /> LETTERBOXD.COM/TATSUIK{' '}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {films.map((film) => (
            <a
              key={film.link}
              href={film.link}
              target="_blank"
              rel="noreferrer"
              className="film-card card-texture group flex gap-4 border border-white/15 p-3.5 hover:border-[#f2c94c]/70 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-24 shrink-0 overflow-hidden border border-white/15 bg-[#111111]">
                <img
                  src={film.poster}
                  alt={film.title}
                  className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono-spec text-[10px]">
                    <span className="text-[#f2c94c] font-bold">{renderStars(film.rating)}</span>
                    <span className="text-[#9e9a93]">{film.year}</span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl uppercase leading-tight text-[#f2efe9] group-hover:text-[#f2c94c] transition-colors">
                    {film.title}
                  </h3>
                  {film.review && (
                    <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#9e9a93]">
                      &ldquo;{film.review}&rdquo;
                    </p>
                  )}
                </div>

                <div className="mt-2 flex items-center justify-between font-mono-spec text-[10px] text-[#9e9a93]">
                  <span>{film.watchedDate}</span>
                  <span className="text-[#e83e52] font-bold">LOG ↗</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
