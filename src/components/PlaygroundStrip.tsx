import { useState } from 'react';
import { ArrowUpRight, Guitar, Sparkles } from 'lucide-react';
import { playChord, playClickSound } from '../utils/soundFx';

const CHORDS = [
  { name: 'Am7', notes: 'A · C · E · G', freqs: [220, 261.63, 329.63, 392], color: '#f2c94c' },
  { name: 'Fmaj7', notes: 'F · A · C · E', freqs: [174.61, 220, 261.63, 329.63], color: '#e83e52' },
  { name: 'Cmaj7', notes: 'C · E · G · B', freqs: [261.63, 329.63, 392, 493.88], color: '#2f54eb' },
  { name: 'G6', notes: 'G · B · D · E', freqs: [196, 246.94, 293.66, 329.63], color: '#f4b8c8' },
];

const EIP_CARDS = [
  {
    eip: 'EIP-1559',
    title: 'FEE MARKET REFORM',
    rarity: 'LEGENDARY',
    power: '98',
    effect: 'Burns base fee every block. Permanently changed Ethereum gas economics.',
    accent: '#f2c94c',
  },
  {
    eip: 'EIP-4844',
    title: 'PROTO-DANKSHARDING',
    rarity: 'MYTHIC',
    power: '96',
    effect: 'Unlocks blobspace for L2 rollups. Cut data availability fees by 10x+.',
    accent: '#e83e52',
  },
  {
    eip: 'EIP-7702',
    title: 'SET EOA CODE',
    rarity: 'EPIC',
    power: '91',
    effect: 'Lets regular accounts temporarily act like smart wallets in one tx.',
    accent: '#2f54eb',
  },
];

export function PlaygroundStrip() {
  const [activeChord, setActiveChord] = useState<string | null>(null);
  const [cardIdx, setCardIdx] = useState(0);

  const strum = (chord: (typeof CHORDS)[number]) => {
    setActiveChord(chord.name);
    playChord(chord.freqs);
    setTimeout(() => setActiveChord(null), 420);
  };

  const currentCard = EIP_CARDS[cardIdx];

  const nextCard = () => {
    playClickSound();
    setCardIdx((i) => (i + 1) % EIP_CARDS.length);
  };

  return (
    <section id="playground" className="relative border-b border-white/10 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-4">
          <div>
            <span className="font-mono-spec text-[11px] font-bold uppercase tracking-widest text-[#f2c94c]">
              INTERACTIVE // MINI TOYS
            </span>
            <h2 className="mt-1 font-display text-4xl sm:text-6xl uppercase leading-none text-[#f2efe9]">
              PLAYGROUND
            </h2>
          </div>
          <span className="font-mono-spec text-xs text-[#9e9a93]">
            CLICK TO STRUM OR CYCLE CARDS
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* 2AM Guitar Chord Pad */}
          <div className="card-texture border border-white/15 p-6 lg:col-span-6">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-2 font-mono-spec text-xs font-bold uppercase tracking-wider text-[#f2c94c]">
                <Guitar className="h-4 w-4" /> 2AM GUITAR PAD
              </span>
              <span className="font-mono-spec text-[10px] text-[#9e9a93]">WEB AUDIO SYNTH</span>
            </div>

            <p className="text-sm text-[#9e9a93] mb-5">
              Tap a chord to strum. (Make sure sound isn&apos;t muted.)
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {CHORDS.map((c) => {
                const isActive = activeChord === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => strum(c)}
                    className={`border p-4 text-left transition-all cursor-pointer ${
                      isActive
                        ? 'scale-95 border-white bg-white/15'
                        : 'border-white/20 bg-[#111111] hover:border-[#f2c94c]'
                    }`}
                  >
                    <div
                      className="font-display text-3xl uppercase leading-none"
                      style={{ color: c.color }}
                    >
                      {c.name}
                    </div>
                    <div className="mt-2 font-mono-spec text-[10px] text-[#9e9a93]">{c.notes}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ETHQuest Collectible EIP Card Preview */}
          <div className="card-texture border border-white/15 p-6 lg:col-span-6">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-2 font-mono-spec text-xs font-bold uppercase tracking-wider text-[#e83e52]">
                <Sparkles className="h-4 w-4" /> ETHQUEST COLLECTIBLE CARD
              </span>
              <a
                href="https://www.tatsuik.xyz/play"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono-spec text-[10px] font-bold uppercase text-[#f2c94c] hover:underline"
              >
                PLAY FULL GAME <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <button
              type="button"
              onClick={nextCard}
              className="group w-full border-2 border-[#f2c94c]/50 bg-[#111111] p-4 text-left hover:border-[#f2c94c] transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between font-mono-spec text-[10px] font-bold uppercase mb-2">
                <span
                  className="px-2 py-0.5 text-[#111111]"
                  style={{ backgroundColor: currentCard.accent }}
                >
                  {currentCard.rarity} · {currentCard.eip}
                </span>
                <span className="text-[#f2c94c]">PWR {currentCard.power}</span>
              </div>

              <div className="font-display text-2xl sm:text-3xl uppercase text-[#f2efe9]">
                {currentCard.title}
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-[#9e9a93]">{currentCard.effect}</p>

              <div className="mt-3 font-mono-spec text-[10px] text-[#f2c94c] uppercase">
                TAP CARD TO DRAW NEXT ({cardIdx + 1}/{EIP_CARDS.length}) ↻
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
