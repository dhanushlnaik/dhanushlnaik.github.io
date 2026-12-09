import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, Fingerprint } from 'lucide-react';

interface ClubEntry {
  id: string;
  memberNo: string;
  name: string;
  note: string;
  ink: string;
  seed: number;
  date: string;
}

const INK_OPTIONS = [
  { label: 'CRIMSON', hex: '#e83e52' },
  { label: 'OCHRE', hex: '#f2c94c' },
  { label: 'COBALT', hex: '#2f54eb' },
  { label: 'BLUSH', hex: '#f4b8c8' },
  { label: 'CREAM', hex: '#f2efe9' },
];

const SEED_ENTRIES: ClubEntry[] = [
  {
    id: 'seed-1',
    memberNo: '001',
    name: 'dhanush',
    note: 'founder of doin cool things club. drop your print & a movie rec.',
    ink: '#f2c94c',
    seed: 104729,
    date: 'DEC 2026',
  },
  {
    id: 'seed-2',
    memberNo: '002',
    name: 'anon eth dev',
    note: 'came for EIPsInsight, stayed for the dark collage.',
    ink: '#e83e52',
    seed: 492811,
    date: 'DEC 2026',
  },
  {
    id: 'seed-3',
    memberNo: '003',
    name: 'cinema kid',
    note: '5 stars on The Prestige is the only valid opinion.',
    ink: '#f4b8c8',
    seed: 883194,
    date: 'DEC 2026',
  },
];

const STORAGE_KEY = 'tatsui_club_fingerprints_v1';

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Generates a unique, deterministic SVG fingerprint whorl from a numeric seed.
 */
function FingerprintArt({
  seed,
  color,
  className = 'w-20 h-24',
}: {
  seed: number;
  color: string;
  className?: string;
}) {
  const rings = 9;
  const tilt = ((seed % 21) - 10) * 1.1;
  const cxOffset = ((seed >> 4) % 7) - 3;
  const cyOffset = ((seed >> 8) % 7) - 3;

  return (
    <svg
      viewBox="0 0 100 120"
      className={className}
      fill="none"
      aria-hidden="true"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {Array.from({ length: rings }).map((_, idx) => {
        const rx = 8 + idx * 4.4;
        const ry = 12 + idx * 5.2;
        const dashA = 18 + ((seed >> (idx % 12)) % 28);
        const dashB = 5 + ((seed >> ((idx + 3) % 10)) % 9);
        const offset = ((seed * (idx + 1)) % 45);
        return (
          <ellipse
            key={idx}
            cx={50 + cxOffset * (1 - idx / rings)}
            cy={60 + cyOffset * (1 - idx / rings)}
            rx={rx}
            ry={ry}
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeDasharray={`${dashA} ${dashB}`}
            strokeDashoffset={offset}
            opacity={0.92 - idx * 0.03}
          />
        );
      })}
    </svg>
  );
}

export function ClubBookPage({ onBack }: { onBack: () => void }) {
  const [entries, setEntries] = useState<ClubEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ClubEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return SEED_ENTRIES;
  });

  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [ink, setInk] = useState(INK_OPTIONS[0].hex);
  const [stamping, setStamping] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  const padRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.from('.club-reveal', {
        y: 26,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // ignore
    }
  }, [entries]);

  const previewSeed = hashString(`${name || 'guest'}-${ink}`);

  const handleStamp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanNote = note.trim();
    if (!cleanName || !cleanNote) return;

    setStamping(true);
    if (padRef.current) {
      gsap.fromTo(
        padRef.current,
        { scale: 0.92 },
        { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.4)' }
      );
    }

    const nextNum = String(entries.length + 1).padStart(3, '0');
    const newEntry: ClubEntry = {
      id: `fp-${Date.now()}`,
      memberNo: nextNum,
      name: cleanName.slice(0, 26),
      note: cleanNote.slice(0, 120),
      ink,
      seed: hashString(`${cleanName}-${Date.now()}`),
      date: new Date()
        .toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
        .toUpperCase(),
    };

    setTimeout(() => {
      setEntries((prev) => [newEntry, ...prev]);
      setName('');
      setNote('');
      setStamping(false);
    }, 260);
  };

  return (
    <section ref={pageRef} className="min-h-screen py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Top Bar */}
        <div className="club-reveal mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#181818] px-4 py-2 font-mono-spec text-xs font-bold uppercase tracking-wider text-[#f2efe9] hover:border-[#f2c94c] hover:text-[#f2c94c] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> BACK TO PORTFOLIO
          </button>

          <span className="border border-white/20 bg-[#f2c94c] px-3 py-1 font-mono-spec text-[11px] font-bold uppercase text-[#111111]">
            {entries.length} FINGERPRINTS RECORDED
          </span>
        </div>

        {/* Header */}
        <div className="club-reveal mb-12">
          <span className="font-mono-spec text-[11px] font-bold uppercase tracking-widest text-[#e83e52]">
            DOIN&apos; COOL THINGS CLUB // ARCHIVE
          </span>
          <h1 className="mt-1 font-display text-5xl sm:text-7xl uppercase leading-[0.95] text-[#f2efe9]">
            LEAVE YOUR FINGERPRINT<span className="text-[#f2c94c]">.</span>
          </h1>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-[#9e9a93]">
            Every name generates a 1-of-1 ridge pattern. Pick your ink, drop a note, and tap the
            scanner to stamp your card into the club book.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Left: Fingerprint Scanner Form */}
          <form
            onSubmit={handleStamp}
            className="club-reveal card-texture border border-white/20 p-6 lg:col-span-5"
          >
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="club-name"
                  className="block font-mono-spec text-[10px] uppercase tracking-wider text-[#9e9a93] mb-1.5"
                >
                  YOUR NAME / HANDLE
                </label>
                <input
                  id="club-name"
                  type="text"
                  required
                  maxLength={26}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="@dhanush or your name"
                  className="w-full border border-white/20 bg-[#111111] px-3.5 py-2.5 text-sm text-[#f2efe9] placeholder:text-[#6e6257] focus:border-[#f2c94c] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="club-note"
                  className="block font-mono-spec text-[10px] uppercase tracking-wider text-[#9e9a93] mb-1.5"
                >
                  NOTE / MOVIE REC / LORE
                </label>
                <textarea
                  id="club-note"
                  required
                  rows={2}
                  maxLength={120}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="say hi or drop a 5-star film..."
                  className="w-full resize-none border border-white/20 bg-[#111111] px-3.5 py-2.5 text-sm text-[#f2efe9] placeholder:text-[#6e6257] focus:border-[#f2c94c] focus:outline-none"
                />
              </div>

              <div>
                <span className="block font-mono-spec text-[10px] uppercase tracking-wider text-[#9e9a93] mb-2">
                  INK COLOR
                </span>
                <div className="flex flex-wrap gap-2">
                  {INK_OPTIONS.map((opt) => (
                    <button
                      key={opt.hex}
                      type="button"
                      onClick={() => setInk(opt.hex)}
                      aria-label={`Select ${opt.label} ink`}
                      className={`flex items-center gap-1.5 border px-2.5 py-1.5 font-mono-spec text-[10px] font-bold cursor-pointer transition-colors ${
                        ink === opt.hex
                          ? 'border-white bg-white/10 text-[#f2efe9]'
                          : 'border-white/15 bg-[#111111] text-[#9e9a93]'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-black/40"
                        style={{ backgroundColor: opt.hex }}
                      />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Fingerprint Tap Pad */}
              <button
                ref={padRef}
                type="submit"
                className="group relative mt-2 flex w-full flex-col items-center justify-center border-2 border-dashed border-white/25 bg-[#111111] py-6 px-4 text-center hover:border-[#f2c94c] transition-colors cursor-pointer"
              >
                <div className="relative flex items-center justify-center">
                  <FingerprintArt
                    seed={previewSeed}
                    color={ink}
                    className={`w-24 h-28 transition-transform duration-300 ${
                      stamping ? 'scale-110' : 'group-hover:scale-105'
                    }`}
                  />
                </div>
                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#e83e52] px-4 py-1.5 font-mono-spec text-[11px] font-bold uppercase tracking-wider text-white group-hover:bg-[#f2c94c] group-hover:text-[#111111] transition-colors">
                  <Fingerprint className="h-3.5 w-3.5" />
                  {stamping ? 'STAMPING...' : 'TAP TO STAMP FINGERPRINT'}
                </span>
              </button>
            </div>
          </form>

          {/* Right: Stamped Fingerprint Cards Wall */}
          <div className="club-reveal grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="card-texture relative flex items-center gap-4 border border-white/15 p-4"
              >
                <div className="shrink-0 border border-white/10 bg-[#111111] p-2">
                  <FingerprintArt seed={entry.seed} color={entry.ink} className="w-16 h-20" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 font-mono-spec text-[10px]">
                    <span className="font-bold" style={{ color: entry.ink }}>
                      MEMBER #{entry.memberNo}
                    </span>
                    <span className="text-[#9e9a93]">{entry.date}</span>
                  </div>
                  <div className="mt-0.5 font-script-plate text-2xl text-[#f2efe9] truncate">
                    {entry.name}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#9e9a93]">{entry.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
