import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, Fingerprint, X } from 'lucide-react';

interface ClubEntry {
  id: string | number;
  member_no: string;
  name: string;
  note: string;
  ink: string;
  seed: number;
  pos_x: number;
  pos_y: number;
  created_at?: string;
}

const INK_OPTIONS = [
  { label: 'CRIMSON', hex: '#e83e52' },
  { label: 'OCHRE', hex: '#f2c94c' },
  { label: 'COBALT', hex: '#2f54eb' },
  { label: 'BLUSH', hex: '#f4b8c8' },
  { label: 'CREAM', hex: '#f2efe9' },
];

const FALLBACK_ENTRIES: ClubEntry[] = [
  {
    id: 'seed-1',
    member_no: '001',
    name: 'dhanush',
    note: 'founder of doin cool things club. drop your print & a movie rec.',
    ink: '#f2c94c',
    seed: 104729,
    pos_x: 18,
    pos_y: 28,
  },
  {
    id: 'seed-2',
    member_no: '002',
    name: 'anon eth dev',
    note: 'came for EIPsInsight, stayed for the dark collage.',
    ink: '#e83e52',
    seed: 492811,
    pos_x: 52,
    pos_y: 22,
  },
  {
    id: 'seed-3',
    member_no: '003',
    name: 'cinema kid',
    note: '5 stars on The Prestige is the only valid opinion.',
    ink: '#f4b8c8',
    seed: 883194,
    pos_x: 78,
    pos_y: 56,
  },
];

const API_BASE = import.meta.env.VITE_CLUB_API_URL || '';
const STORAGE_KEY = 'tatsui_club_fingerprints_v2';

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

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
        const offset = (seed * (idx + 1)) % 45;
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
            opacity={0.94 - idx * 0.03}
          />
        );
      })}
    </svg>
  );
}

export function ClubBookPage({ onBack }: { onBack: () => void }) {
  const [entries, setEntries] = useState<ClubEntry[]>(FALLBACK_ENTRIES);
  const [selected, setSelected] = useState<ClubEntry | null>(null);
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [ink, setInk] = useState(INK_OPTIONS[0].hex);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [dbConnected, setDbConnected] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);
  const laserRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Load entries from Postgres API (fallback to localStorage)
  useEffect(() => {
    window.scrollTo(0, 0);
    let cancelled = false;

    async function load() {
      if (API_BASE) {
        try {
          const res = await fetch(`${API_BASE}/api/fingerprints`);
          if (res.ok) {
            const data = (await res.json()) as { entries?: ClubEntry[] };
            if (!cancelled && data.entries && data.entries.length > 0) {
              setEntries(data.entries);
              setDbConnected(true);
              return;
            }
          }
        } catch {
          // fallback below
        }
      }
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && !cancelled) {
          const parsed = JSON.parse(saved) as ClubEntry[];
          if (Array.isArray(parsed) && parsed.length > 0) setEntries(parsed);
        }
      } catch {
        // ignore
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.club-reveal', {
        y: 24,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  // Testimonial modal control
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    const onClick = (e: MouseEvent) => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
        dialog.close();
      }
    };
    dialog.addEventListener('click', onClick);
    return () => dialog.removeEventListener('click', onClick);
  }, []);

  const previewSeed = hashString(`${name || 'guest'}-${ink}`);

  const handleScanAndStamp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanNote = note.trim();
    if (!cleanName || !cleanNote || scanning) return;

    setScanning(true);
    setScanProgress(0);

    // Biometric laser sweep animation
    if (laserRef.current) {
      gsap.fromTo(
        laserRef.current,
        { top: '8%', opacity: 1 },
        { top: '88%', duration: 0.55, repeat: 1, yoyo: true, ease: 'power1.inOut' }
      );
    }

    const progObj = { val: 0 };
    gsap.to(progObj, {
      val: 100,
      duration: 1.05,
      ease: 'power2.out',
      onUpdate: () => setScanProgress(Math.round(progObj.val)),
    });

    const newSeed = hashString(`${cleanName}-${Date.now()}`);
    let posX = 12 + (newSeed % 76);
    let posY = 14 + ((newSeed >> 6) % 70);
    for (let attempt = 0; attempt < 24; attempt++) {
      const candidateX = 12 + ((newSeed + attempt * 37) % 76);
      const candidateY = 14 + (((newSeed >> 4) + attempt * 29) % 70);
      const tooClose = entries.some(
        (item) => Math.hypot(item.pos_x - candidateX, item.pos_y - candidateY) < 16
      );
      if (!tooClose) {
        posX = candidateX;
        posY = candidateY;
        break;
      }
    }

    await new Promise((r) => setTimeout(r, 1100));

    let savedEntry: ClubEntry | null = null;
    if (API_BASE) {
      try {
        const res = await fetch(`${API_BASE}/api/fingerprints`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: cleanName.slice(0, 26),
            note: cleanNote.slice(0, 140),
            ink,
            seed: newSeed,
            pos_x: posX,
            pos_y: posY,
          }),
        });
        if (res.ok) {
          const json = (await res.json()) as { entry?: ClubEntry };
          if (json.entry) {
            savedEntry = json.entry;
            setDbConnected(true);
          }
        }
      } catch {
        // fallback to local
      }
    }

    if (!savedEntry) {
      savedEntry = {
        id: `fp-${Date.now()}`,
        member_no: String(entries.length + 1).padStart(3, '0'),
        name: cleanName.slice(0, 26),
        note: cleanNote.slice(0, 140),
        ink,
        seed: newSeed,
        pos_x: posX,
        pos_y: posY,
        created_at: new Date().toISOString(),
      };
    }

    setEntries((prev) => {
      const next = [savedEntry!, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });

    setName('');
    setNote('');
    setScanning(false);
    setScanProgress(0);
    setSelected(savedEntry);
  };

  return (
    <section ref={pageRef} className="min-h-screen py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Bar */}
        <div className="club-reveal mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#181818] px-4 py-2 font-mono-spec text-xs font-bold uppercase tracking-wider text-[#f2efe9] hover:border-[#f2c94c] hover:text-[#f2c94c] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> BACK TO PORTFOLIO
          </button>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono-spec text-[10px] uppercase text-[#9e9a93]">
              <span
                className={`h-2 w-2 rounded-full ${
                  dbConnected ? 'bg-[#2eb872]' : 'bg-[#f2c94c]'
                }`}
              />
              {dbConnected ? 'POSTGRES SYNCED' : 'LOCAL + READY'}
            </span>
            <span className="border border-white/20 bg-[#f2c94c] px-3 py-1 font-mono-spec text-[11px] font-bold uppercase text-[#111111]">
              {entries.length} FINGERPRINTS ON WALL
            </span>
          </div>
        </div>

        {/* Header */}
        <div className="club-reveal mb-10">
          <span className="font-mono-spec text-[11px] font-bold uppercase tracking-widest text-[#e83e52]">
            DOIN&apos; COOL THINGS CLUB // BIOMETRIC WHITEBOARD
          </span>
          <h1 className="mt-1 font-display text-5xl sm:text-7xl uppercase leading-[0.95] text-[#f2efe9]">
            SIGN THE WHITEBOARD<span className="text-[#f2c94c]">.</span>
          </h1>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-[#9e9a93]">
            Scan your unique fingerprint onto the club whiteboard. Click any fingerprint on the
            board to read their testimonial.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Left: Biometric Scanner Form */}
          <form
            onSubmit={handleScanAndStamp}
            className="club-reveal card-texture border border-white/20 p-5 sm:p-6 lg:col-span-4"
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
                  YOUR TESTIMONIAL / NOTE
                </label>
                <textarea
                  id="club-note"
                  required
                  rows={2}
                  maxLength={140}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="drop a testimonial, hi, or 5-star movie..."
                  className="w-full resize-none border border-white/20 bg-[#111111] px-3.5 py-2.5 text-sm text-[#f2efe9] placeholder:text-[#6e6257] focus:border-[#f2c94c] focus:outline-none"
                />
              </div>

              <div>
                <span className="block font-mono-spec text-[10px] uppercase tracking-wider text-[#9e9a93] mb-2">
                  INK COLOR
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {INK_OPTIONS.map((opt) => (
                    <button
                      key={opt.hex}
                      type="button"
                      onClick={() => setInk(opt.hex)}
                      className={`flex items-center gap-1.5 border px-2.5 py-1 font-mono-spec text-[10px] font-bold cursor-pointer transition-colors ${
                        ink === opt.hex
                          ? 'border-white bg-white/10 text-[#f2efe9]'
                          : 'border-white/15 bg-[#111111] text-[#9e9a93]'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-black/40"
                        style={{ backgroundColor: opt.hex }}
                      />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile-Style Biometric Fingerprint Scanner Pad */}
              <button
                type="submit"
                disabled={scanning}
                className="group relative mt-2 flex w-full flex-col items-center justify-center overflow-hidden border-2 border-dashed border-white/25 bg-[#0c0c0c] py-6 px-4 text-center hover:border-[#f2c94c] transition-colors cursor-pointer disabled:cursor-wait"
              >
                {/* Scanner Frame */}
                <div className="relative flex h-32 w-28 items-center justify-center rounded-xl border border-white/15 bg-[#141414] p-2 overflow-hidden">
                  <FingerprintArt
                    seed={previewSeed}
                    color={ink}
                    className={`w-24 h-28 transition-transform duration-300 ${
                      scanning ? 'scale-105' : 'group-hover:scale-105'
                    }`}
                  />

                  {/* Glowing Laser Scan Line */}
                  <div
                    ref={laserRef}
                    className={`pointer-events-none absolute left-1 right-1 h-0.5 rounded-full transition-opacity ${
                      scanning ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                      backgroundColor: ink,
                      boxShadow: `0 0 12px 3px ${ink}`,
                    }}
                  />
                </div>

                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#e83e52] px-4 py-1.5 font-mono-spec text-[11px] font-bold uppercase tracking-wider text-white group-hover:bg-[#f2c94c] group-hover:text-[#111111] transition-colors">
                  <Fingerprint className="h-3.5 w-3.5" />
                  {scanning ? `SCANNING... ${scanProgress}%` : 'TAP TO SCAN & SIGN'}
                </span>
              </button>
            </div>
          </form>

          {/* Right: Huge Interactive Fingerprint Whiteboard */}
          <div className="club-reveal lg:col-span-8">
            <div
              className="relative min-h-[540px] sm:min-h-[620px] w-full overflow-hidden border-2 border-white/20 bg-[#141414] p-4 shadow-2xl"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
                backgroundSize: '36px 36px',
              }}
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-4 font-mono-spec text-[10px] uppercase tracking-widest text-[#9e9a93]">
                <span>WHITEBOARD // CLICK ANY FINGERPRINT FOR TESTIMONIAL</span>
                <span>{entries.length} PRINTS</span>
              </div>

              {/* Desktop Freeform Whiteboard Canvas */}
              <div className="relative hidden md:block h-[540px] w-full">
                {entries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelected(entry)}
                    style={{
                      left: `${entry.pos_x}%`,
                      top: `${entry.pos_y}%`,
                    }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center p-2 transition-transform duration-200 hover:scale-115 hover:z-20 cursor-pointer"
                  >
                    <div className="relative rounded-lg border border-transparent p-1.5 group-hover:border-white/25 group-hover:bg-[#191919]/90 transition-colors">
                      <FingerprintArt
                        seed={entry.seed}
                        color={entry.ink}
                        className="w-16 h-20 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
                      />
                    </div>
                    <span
                      className="mt-1 font-script-plate text-xl leading-none drop-shadow"
                      style={{ color: entry.ink }}
                    >
                      {entry.name}
                    </span>
                    <span className="font-mono-spec text-[9px] text-[#9e9a93] opacity-75 group-hover:opacity-100">
                      #{entry.member_no} · read ↗
                    </span>
                  </button>
                ))}
              </div>

              {/* Mobile Clean Grid Whiteboard */}
              <div className="grid grid-cols-2 gap-4 md:hidden py-2">
                {entries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelected(entry)}
                    className="flex flex-col items-center border border-white/10 bg-[#181818]/80 p-3 text-center hover:border-[#f2c94c] cursor-pointer"
                  >
                    <FingerprintArt seed={entry.seed} color={entry.ink} className="w-16 h-20" />
                    <span
                      className="mt-1.5 font-script-plate text-xl leading-none"
                      style={{ color: entry.ink }}
                    >
                      {entry.name}
                    </span>
                    <span className="mt-0.5 font-mono-spec text-[9px] text-[#9e9a93]">
                      #{entry.member_no} · tap to read
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial Reader Dialog */}
      <dialog
        ref={dialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="testimonial-title"
        onClose={() => setSelected(null)}
        className="w-full"
      >
        {selected && (
          <div className="border border-white/25 bg-[#161616] p-6 sm:p-8 text-[#f2efe9] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-4 mb-5">
              <div className="flex items-center gap-4">
                <div className="border border-white/15 bg-[#111111] p-2">
                  <FingerprintArt seed={selected.seed} color={selected.ink} className="w-14 h-16" />
                </div>
                <div>
                  <span
                    className="font-mono-spec text-[11px] font-bold uppercase tracking-widest"
                    style={{ color: selected.ink }}
                  >
                    MEMBER #{selected.member_no}
                  </span>
                  <h1 id="testimonial-title" className="font-script-plate text-4xl leading-none mt-1">
                    {selected.name}
                  </h1>
                </div>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Close testimonial"
                className="border border-white/25 p-2 hover:bg-[#f2efe9] hover:text-[#111111] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <blockquote className="text-lg sm:text-2xl leading-relaxed text-[#f2efe9]">
              &ldquo;{selected.note}&rdquo;
            </blockquote>

            <div className="mt-6 font-mono-spec text-[10px] uppercase text-[#9e9a93]">
              DOIN&apos; COOL THINGS CLUB · STAMPED ON WHITEBOARD
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
