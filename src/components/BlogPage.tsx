import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { BlogPost } from '../data/portfolioData';

export function BlogPage({
  post,
  onBack,
  onSelectPost,
  allPosts,
}: {
  post: BlogPost;
  onBack: () => void;
  onSelectPost: (post: BlogPost) => void;
  allPosts: BlogPost[];
}) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.from('.blog-page-reveal', {
        y: 26,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, pageRef);
    return () => ctx.revert();
  }, [post.id]);

  const related = allPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <article ref={pageRef} className="min-h-screen py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* Top Back Bar */}
        <div className="blog-page-reveal mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#181818] px-4 py-2 font-mono-spec text-xs font-bold uppercase tracking-wider text-[#f2efe9] hover:border-[#f2c94c] hover:text-[#f2c94c] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> BACK TO PORTFOLIO
          </button>

          <div className="flex items-center gap-3 font-mono-spec text-[11px] text-[#9e9a93]">
            <span className="text-[#e83e52] font-bold">ESSAY {post.num}</span>
            <span>·</span>
            <span>{post.date}</span>
            {post.source && (
              <>
                <span>·</span>
                <span className="text-[#f2c94c]">{post.source}</span>
              </>
            )}
          </div>
        </div>

        {/* Title & Meta */}
        <header className="blog-page-reveal mb-8">
          <h1 className="font-display text-4xl sm:text-6xl uppercase leading-[0.98] text-[#f2efe9]">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-[#9e9a93]">{post.description}</p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-white/15 bg-[#181818] px-2.5 py-1 font-mono-spec text-[11px] text-[#9e9a93]"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {post.externalUrl && (
              <a
                href={post.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#e83e52] px-4 py-2 font-mono-spec text-[11px] font-bold uppercase text-white hover:bg-[#f2c94c] hover:text-[#111111] transition-colors"
              >
                READ ORIGINAL ON {post.source ?? 'SITE'} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </header>

        {/* Cover Image */}
        <div className="blog-page-reveal mb-10 overflow-hidden border border-white/20 bg-[#181818]">
          <img
            src={post.image}
            alt={post.title}
            className="aspect-video w-full object-cover"
          />
        </div>

        {/* Essay Content */}
        <div className="blog-page-reveal space-y-8 border-b border-white/15 pb-12">
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#f2c94c] mb-2">
                {sec.heading}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#f2efe9]/90">{sec.body}</p>
            </section>
          ))}
        </div>

        {/* More Essays */}
        <div className="blog-page-reveal mt-12">
          <div className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#9e9a93] mb-5">
            KEEP READING
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => onSelectPost(r)}
                className="card-texture text-left border border-white/15 p-3 hover:border-[#f2c94c]/60 transition-colors cursor-pointer"
              >
                <img
                  src={r.image}
                  alt={r.title}
                  className="aspect-video w-full object-cover mb-2.5 border border-white/10"
                />
                <span className="font-mono-spec text-[10px] text-[#e83e52] font-bold">
                  {r.num} · {r.date}
                </span>
                <div className="mt-1 font-display text-xl uppercase leading-tight text-[#f2efe9]">
                  {r.title}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
