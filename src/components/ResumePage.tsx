import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowUpRight, Printer } from 'lucide-react';

const EXPERIENCE = [
  {
    role: 'Fullstack & Ethereum Developer',
    org: 'Avarch LLC (EIPsInsight · BlobLens)',
    period: '2023 – PRESENT',
    points: [
      'Building EIPsInsight, tracking Ethereum EIPs, ERCs, RIPs, and network upgrade timelines.',
      'Built BlobLens for live EIP-4844 blob analytics using a custom Rust Reth ExEx, ClickHouse, and Next.js 16.',
    ],
  },
  {
    role: 'Founder · Developer & Creative',
    org: 'Tatsuik Studio (tatsuik.com)',
    period: '2025 – PRESENT',
    points: [
      'Shipping fullstack web apps, Web3 games (ETHQuest for Devcon 8), branding, posters, and video edits.',
      'Built ClockThatDaily, SolTrac (Solana tx simulator SDK/CLI), and client sites.',
    ],
  },
  {
    role: 'Technical Writer',
    org: 'EtherWorld',
    period: '2023 – 2024',
    points: [
      'Wrote Ethereum protocol explainers, upgrade breakdowns, and ecosystem coverage.',
    ],
  },
  {
    role: 'Community Admin & Bot Developer',
    org: '45k+ Member Discord Community',
    period: '2021 – 2024',
    points: [
      'Co-built Not Amy, a verified Discord gaming bot handling 40k+ members with Node.js and MongoDB.',
    ],
  },
];

export function ResumePage({ onBack }: { onBack: () => void }) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.from('.resume-reveal', {
        y: 22,
        duration: 0.6,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={pageRef} className="min-h-screen py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="resume-reveal mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 print:hidden">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#181818] px-4 py-2 font-mono-spec text-xs font-bold uppercase tracking-wider text-[#f2efe9] hover:border-[#f2c94c] hover:text-[#f2c94c] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> BACK TO PORTFOLIO
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-[#f2c94c] px-4 py-2 font-mono-spec text-xs font-bold uppercase tracking-wider text-[#111111] hover:bg-[#f2efe9] transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" /> PRINT / SAVE PDF
          </button>
        </div>

        <header className="resume-reveal border-b border-white/15 pb-6 mb-8">
          <div className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#e83e52]">
            RESUME // TATSUI.ME
          </div>
          <h1 className="mt-1 font-display text-5xl sm:text-7xl uppercase leading-none text-[#f2efe9]">
            DHANUSH NAIK
          </h1>
          <p className="mt-2 font-mono-spec text-xs sm:text-sm text-[#9e9a93]">
            Fullstack &amp; Web3 Developer · Designer · Bhatkal, India · dhanushlnaik@gmail.com
          </p>
        </header>

        <div className="resume-reveal space-y-8 mb-12">
          <div>
            <h2 className="font-display text-3xl uppercase text-[#f2c94c] mb-4">EXPERIENCE</h2>
            <div className="space-y-6">
              {EXPERIENCE.map((exp) => (
                <div key={exp.org} className="card-texture border border-white/15 p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-[#f2efe9]">{exp.role}</h3>
                    <span className="font-mono-spec text-xs text-[#e83e52] font-bold">
                      {exp.period}
                    </span>
                  </div>
                  <div className="font-mono-spec text-xs text-[#f2c94c] mb-3">{exp.org}</div>
                  <ul className="space-y-1.5 text-sm text-[#9e9a93]">
                    {exp.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="text-[#e83e52]">✦</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="card-texture border border-white/15 p-5">
              <h2 className="font-display text-2xl uppercase text-[#f2c94c] mb-3">STACK</h2>
              <p className="font-mono-spec text-xs leading-relaxed text-[#9e9a93]">
                TypeScript · Next.js · React · Tailwind · GSAP · Node.js · PostgreSQL · Prisma ·
                MongoDB · Rust (Reth ExEx) · ClickHouse · Premiere Pro · Photoshop
              </p>
            </div>

            <div className="card-texture border border-white/15 p-5">
              <h2 className="font-display text-2xl uppercase text-[#f2c94c] mb-3">EDUCATION &amp; LINKS</h2>
              <p className="text-sm text-[#f2efe9] font-semibold">
                NMAM Institute of Technology (ISE)
              </p>
              <div className="mt-3 flex flex-wrap gap-3 font-mono-spec text-xs">
                <a
                  href="https://github.com/dhanushlnaik"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#f2c94c] hover:underline"
                >
                  GITHUB <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href="https://x.com/iamdhanushlnaik"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#f2c94c] hover:underline"
                >
                  X <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href="https://www.linkedin.com/in/dhanushlnaik/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#f2c94c] hover:underline"
                >
                  LINKEDIN <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
