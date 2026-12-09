import { ArrowLeft } from 'lucide-react';

export function NotFoundPage({ onBack }: { onBack: () => void }) {
  return (
    <section className="flex min-h-[75vh] items-center justify-center py-16 px-5">
      <div className="max-w-lg text-center">
        <img
          src="/assets/stickers/sticker-black-cat-loading.png"
          alt="Confused black cat sticker"
          className="mx-auto mb-6 w-28 rotate-3 drop-shadow-xl"
        />
        <span className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#e83e52]">
          404 · WRONG TAB
        </span>
        <h1 className="mt-2 font-display text-6xl sm:text-8xl uppercase leading-none text-[#f2efe9]">
          NOT FOUND.
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#9e9a93]">
          Looks like one of the 47 tabs got closed or never existed.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#f2c94c] px-6 py-3 font-mono-spec text-xs font-bold uppercase tracking-wider text-[#111111] hover:bg-[#f2efe9] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" /> BACK TO PORTFOLIO
        </button>
      </div>
    </section>
  );
}
