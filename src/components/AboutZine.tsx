import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AboutZine() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-collage-item', {
        y: 24,
        duration: 0.7,
        stagger: 0.1,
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-b-2 border-[#261d17] bg-[#141211] py-16 text-[#ebe6d8] md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Decorative Stickers */}
        <img
          src="/assets/stickers/sticker-camera-hand-halftone.png"
          alt="Camera hand sticker"
          className="hidden lg:block absolute right-8 top-10 w-24 -rotate-12 opacity-90 drop-shadow-xl pointer-events-none"
        />
        <img
          src="/assets/stickers/sticker-black-cat-loading.png"
          alt="Loading cat sticker"
          className="hidden lg:block absolute left-8 bottom-12 w-20 rotate-6 opacity-90 drop-shadow-xl pointer-events-none"
        />
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Bruno Grazina / Passado Presente Dark Collage */}
          <div className="about-collage-item relative flex justify-center py-6 lg:col-span-5">
            <div className="relative w-[260px] sm:w-[300px]">
              {/* Script About ME above Polaroid */}
              <span className="font-script-plate text-3xl sm:text-4xl text-[#ebe6d8] block mb-2 -rotate-3">
                About ME
              </span>

              {/* Rotating Circular Seal */}
              <div className="hidden sm:flex absolute -left-16 top-20 z-20 h-28 w-28 items-center justify-center">
                <svg
                  viewBox="0 0 120 120"
                  className="h-full w-full animate-spin"
                  style={{ animationDuration: '16s' }}
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="aboutSeal"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text className="fill-[#ebe6d8] font-mono-spec text-[9px] uppercase tracking-[0.2em]">
                    <textPath href="#aboutSeal">
                      DEVELOPER • DESIGNER • CREATIVE •
                    </textPath>
                  </text>
                </svg>
                <span className="absolute font-script-plate text-2xl text-[#c83b2b]">D</span>
              </div>

              {/* Crimson hand-drawn squiggle behind right side */}
              <svg
                viewBox="0 0 120 140"
                className="hidden sm:block absolute -right-12 bottom-6 z-0 w-28 text-[#c83b2b]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M15 20 C 50 5, 30 95, 65 75 C 95 55, 55 130, 105 110"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>

              {/* Polaroid */}
              <div className="relative z-10 border border-white/15 bg-[#ebe6d8] p-3 pb-4 text-[#141211] -rotate-3 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                <img
                  src="/assets/dhanush/dhanush-black-tee-campus.jpg"
                  alt="Dhanush Naik"
                  className="h-64 sm:h-72 w-full object-cover grayscale contrast-125"
                />
                <div className="mt-3 flex items-end justify-between px-1">
                  <span className="font-script-plate text-2xl leading-none">tatsui.me</span>
                  <div className="text-right font-mono-spec text-[9px] font-bold uppercase leading-tight">
                    <div>FROM:</div>
                    <div>BHATKAL, IN</div>
                  </div>
                </div>
              </div>

              {/* Tucked Yellow Club/ID Tag */}
              <div className="hidden sm:block absolute -right-10 top-12 z-20 rotate-[8deg] border border-[#141211] bg-[#e8b030] px-3 py-1.5 font-mono-spec text-[9px] font-bold uppercase text-[#141211] shadow-md">
                DOIN&apos; COOL THINGS CLUB · #01
              </div>
            </div>
          </div>

          {/* Right: HI!! + Clean Short Bio */}
          <div className="about-collage-item lg:col-span-7">
            <h2 className="font-display text-7xl sm:text-8xl uppercase leading-none text-[#ebe6d8] mb-4">
              HI!!
            </h2>

            <div className="space-y-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#ebe6d8]/85">
              <p className="text-base sm:text-lg text-[#ebe6d8]">
                My name is <span className="font-bold text-[#e8b030]">Dhanush Naik</span>, I&apos;m a
                developer &amp; creative based in India.
              </p>

              <p>
                Started with Python in 10th grade and admin-ing a 45k-member Discord server. Now I
                build Ethereum infrastructure at <span className="text-[#ebe6d8] font-semibold">Avarch</span>{' '}
                (EIPsInsight, BlobLens) and run{' '}
                <span className="text-[#ebe6d8] font-semibold">Tatsuik Studio</span>.
              </p>

              <p>
                I like understanding how things work, making things people actually use, and
                jumping straight from protocol specs to posters, video edits, cinema, and music.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Pill Links (Bruno Grazina style) */}
        <div className="about-collage-item mt-14 flex flex-wrap items-center justify-center gap-4 border-t border-white/15 pt-8 font-mono-spec text-xs">
          <a
            href="mailto:dhanushlnaik@gmail.com"
            className="rounded-full border border-[#ebe6d8]/45 px-5 py-2 text-[#ebe6d8] hover:border-[#e8b030] hover:text-[#e8b030] transition-colors"
          >
            dhanushlnaik@gmail.com
          </a>
          <span className="text-[#e8b030]">✦</span>
          <a
            href="https://x.com/iamdhanushlnaik"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#ebe6d8]/45 px-5 py-2 text-[#ebe6d8] hover:border-[#e8b030] hover:text-[#e8b030] transition-colors"
          >
            @iamdhanushlnaik
          </a>
          <span className="text-[#e8b030]">✦</span>
          <a
            href="https://www.tatsuik.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#ebe6d8]/45 px-5 py-2 text-[#ebe6d8] hover:border-[#e8b030] hover:text-[#e8b030] transition-colors"
          >
            www.tatsuik.com
          </a>
        </div>
      </div>
    </section>
  );
}
