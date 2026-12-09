import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS, type BlogPost } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function BlogsSection({ onOpenPost }: { onOpenPost: (post: BlogPost) => void }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.essay-row', {
        y: 22,
        duration: 0.6,
        stagger: 0.06,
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
      id="writing"
      ref={sectionRef}
      className="relative border-b border-white/10 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-4">
          <div>
            <span className="font-mono-spec text-[11px] font-bold uppercase tracking-widest text-[#e83e52]">
              03 // WRITING ({BLOG_POSTS.length} ESSAYS)
            </span>
            <h2 className="mt-1 font-display text-5xl sm:text-7xl uppercase leading-none text-[#f2efe9]">
              ESSAYS &amp; NOTES
            </h2>
          </div>

          <div className="inline-block rounded-full border border-white/20 bg-[#f2c94c] px-4 py-1 font-script-plate text-lg text-[#111111] -rotate-2">
            opens in full page!
          </div>
        </div>

        <div className="divide-y divide-white/10">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={() => onOpenPost(post)}
              className="essay-row group grid items-center gap-5 py-5 md:grid-cols-12 cursor-pointer transition-colors hover:bg-white/[0.03] px-2 -mx-2"
            >
              <div className="md:col-span-3">
                <div className="overflow-hidden border border-white/15 bg-[#181818]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="aspect-video w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="md:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5 font-mono-spec text-[11px] text-[#9e9a93] mb-1">
                  <span className="font-bold text-[#e83e52]">{post.num}</span>
                  <span>{post.date}</span>
                  {post.source && (
                    <span className="border border-white/15 bg-[#181818] px-2 py-0.5 text-[10px] text-[#f2c94c]">
                      {post.source}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl uppercase leading-tight text-[#f2efe9] group-hover:text-[#f2c94c] transition-colors">
                  {post.title}
                </h3>
                <p className="mt-1 text-sm text-[#9e9a93]">{post.description}</p>
              </div>

              <div className="flex md:justify-end md:col-span-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-white/25 px-4 py-2 font-mono-spec text-[11px] font-bold uppercase text-[#f2efe9] group-hover:bg-[#f2efe9] group-hover:text-[#111111] transition-colors">
                  READ <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
