import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WEB3_PHOTOS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function Web3Community() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.irl-card', {
        y: 24,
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

  return (
    <section
      id="community"
      ref={sectionRef}
      className="relative border-b border-white/10 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-4">
          <div>
            <span className="font-mono-spec text-[11px] font-bold uppercase tracking-widest text-[#f2c94c]">
              04 // DEVCON 8 &amp; EIPHUB
            </span>
            <h2 className="mt-1 font-display text-5xl sm:text-7xl uppercase leading-none text-[#f2efe9]">
              WEB3 IRL
            </h2>
          </div>
          <span className="font-mono-spec text-xs text-[#9e9a93]">
            HALLWAY TRACKS &gt; MAIN STAGE
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WEB3_PHOTOS.map((item) => (
            <figure
              key={item.src}
              className="irl-card border border-white/15 bg-[#191919] p-2.5"
            >
              <div className="relative overflow-hidden bg-[#111111]">
                <img
                  src={item.src}
                  alt={item.caption}
                  className="h-52 w-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
                <span className="absolute bottom-2 right-2 bg-[#f2c94c] px-2 py-0.5 font-mono-spec text-[10px] font-bold text-[#111111]">
                  {item.tag}
                </span>
              </div>
              <figcaption className="mt-2.5 font-mono-spec text-xs text-[#9e9a93]">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
