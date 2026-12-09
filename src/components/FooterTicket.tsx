import { useState } from 'react';
import { Check, Copy, ArrowUpRight, Fingerprint, FileText } from 'lucide-react';

export function FooterTicket({
  onOpenClub,
  onOpenResume,
}: {
  onOpenClub: () => void;
  onOpenResume: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const email = 'dhanushlnaik@gmail.com';

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <footer id="contact" className="relative text-[#f2efe9] py-16 md:py-24 print:hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <span className="font-mono-spec text-[11px] uppercase tracking-widest text-[#e83e52]">
              GET IN TOUCH
            </span>

            <h2 className="mt-2 font-display text-5xl sm:text-7xl uppercase leading-[0.95]">
              GOT A WEIRD IDEA OR A COOL BUILD?
            </h2>

            <p className="mt-4 max-w-lg text-sm sm:text-base text-[#9e9a93]">
              Remote from Bhatkal, India (IST). Usually reply within a day. Also down to swap movie
              recs or talk Ethereum.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenClub}
                className="inline-flex items-center gap-2 rounded-full bg-[#e83e52] px-5 py-2.5 font-mono-spec text-xs font-bold text-white cursor-pointer hover:bg-[#f2efe9] hover:text-[#111111] transition-colors"
              >
                <Fingerprint className="h-4 w-4" /> LEAVE FINGERPRINT ↗
              </button>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full bg-[#f2c94c] px-5 py-2.5 font-mono-spec text-xs font-bold text-[#111111] cursor-pointer hover:bg-[#f2efe9] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" /> COPIED!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" /> {email}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 font-mono-spec text-xs font-bold uppercase hover:border-[#f2c94c] hover:text-[#f2c94c] transition-colors cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" /> RESUME
              </button>

              <a
                href="https://github.com/dhanushlnaik"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/25 px-4 py-2.5 font-mono-spec text-xs font-bold uppercase hover:border-[#f2c94c] hover:text-[#f2c94c] transition-colors"
              >
                GITHUB <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href="https://x.com/iamdhanushlnaik"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/25 px-4 py-2.5 font-mono-spec text-xs font-bold uppercase hover:border-[#f2c94c] hover:text-[#f2c94c] transition-colors"
              >
                X (@IAMDHANUSHLNAIK) <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href="https://www.linkedin.com/in/dhanushlnaik/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/25 px-4 py-2.5 font-mono-spec text-xs font-bold uppercase hover:border-[#f2c94c] hover:text-[#f2c94c] transition-colors"
              >
                LINKEDIN <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href="https://www.tatsuik.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/25 px-4 py-2.5 font-mono-spec text-xs font-bold uppercase hover:border-[#f2c94c] hover:text-[#f2c94c] transition-colors"
              >
                TATSUIK STUDIO <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center md:col-span-4">
            <img
              src="/assets/stickers/sticker-uno-reverse-cat.png"
              alt="Uno reverse cat sticker"
              className="w-28 -rotate-6 mb-3 drop-shadow-xl"
            />
            <div className="card-texture rounded-full border border-white/20 px-8 py-4 text-center flex items-center gap-3">
              <img
                src="/assets/logo.png"
                alt="Dhanush pixel logo"
                className="h-10 w-10 rounded-full border border-white/25"
              />
              <div className="text-left">
                <div className="font-script-plate text-2xl text-[#f2c94c] leading-none">
                  tatsui.me
                </div>
                <div className="mt-1 font-mono-spec text-[9px] uppercase tracking-widest text-[#9e9a93]">
                  DOIN&apos; COOL THINGS CLUB
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-5 font-mono-spec text-[11px] text-[#9e9a93]">
          <span>© {new Date().getFullYear()} DHANUSH NAIK · TATSUI.ME</span>
          <span>47 TABS OPEN · ZERO CORPORATE FLUFF</span>
        </div>
      </div>
    </footer>
  );
}
