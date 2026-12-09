import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, Check, Fingerprint, Hand, Minus, Plus, RotateCcw, X } from 'lucide-react';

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
  { label: 'CRIMSON', hex: '#c81d32' },
  { label: 'INK', hex: '#1a1817' },
  { label: 'COBALT', hex: '#2f54eb' },
  { label: 'AMBER', hex: '#d97706' },
  { label: 'PLUM', hex: '#7a2936' },
];

const FALLBACK_ENTRIES: ClubEntry[] = [
  {
    id: 'seed-1',
    member_no: '001',
    name: 'dhanush',
    note: 'founder of doin cool things club. drop your print & a movie rec.',
    ink: '#c81d32',
    seed: 104729,
    pos_x: 24,
    pos_y: 35,
  },
  {
    id: 'seed-2',
    member_no: '002',
    name: 'anon eth dev',
    note: 'came for EIPsInsight, stayed for the dark collage.',
    ink: '#2f54eb',
    seed: 492811,
    pos_x: 52,
    pos_y: 28,
  },
  {
    id: 'seed-3',
    member_no: '003',
    name: 'cinema kid',
    note: '5 stars on The Prestige is the only valid opinion.',
    ink: '#1a1817',
    seed: 883194,
    pos_x: 74,
    pos_y: 58,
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

function normalizeBoardInk(hex: string): string {
  const lower = hex.toLowerCase();
  if (lower === '#f2efe9' || lower === '#f4b8c8') return '#7a2936';
  if (lower === '#f2c94c') return '#d97706';
  if (lower === '#e83e52') return '#c81d32';
  return hex;
}

function FingerprintArt({
  seed,
  color,
  className = 'w-20 h-24',
  revealPct = 100,
}: {
  seed: number;
  color: string;
  className?: string;
  revealPct?: number;
}) {
  const rings = 9;
  const tilt = ((seed % 21) - 10) * 1.1;
  const cxOffset = ((seed >> 4) % 7) - 3;
  const cyOffset = ((seed >> 8) % 7) - 3;
  const clipTop = Math.max(0, 100 - revealPct);

  return (
    <svg
      viewBox="0 0 100 120"
      className={className}
      fill="none"
      aria-hidden="true"
      style={{
        transform: `rotate(${tilt}deg)`,
        clipPath: revealPct < 100 ? `inset(${clipTop}% 0% 0% 0%)` : undefined,
      }}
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
            strokeWidth="2.2"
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

  // Direct on-board press-and-hold imprinting state
  const [signMode, setSignMode] = useState(false);
  const [holdingPos, setHoldingPos] = useState<{ x: number; y: number } | null>(null);
  const [imprintPct, setImprintPct] = useState(0);
  const [capturedSeed, setCapturedSeed] = useState<number>(() => hashString(`${Date.now()}`));
  const [capturedPos, setCapturedPos] = useState<{ x: number; y: number } | null>(null);
  const [showNoteModal, setShowNoteModal] = useState(false);

  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [ink, setInk] = useState(INK_OPTIONS[0].hex);
  const [saving, setSaving] = useState(false);
  const [dbConnected, setDbConnected] = useState(false);

  // Excalidraw Pan & Zoom state
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const panStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  const pageRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const holdTweenRef = useRef<gsap.core.Tween | null>(null);
  const testimonialDialogRef = useRef<HTMLDialogElement>(null);
  const noteDialogRef = useRef<HTMLDialogElement>(null);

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
        y: 20,
        duration: 0.6,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const d = testimonialDialogRef.current;
    if (!d) return;
    if (selected && !d.open) d.showModal();
    if (!selected && d.open) d.close();
  }, [selected]);

  useEffect(() => {
    const d = noteDialogRef.current;
    if (!d) return;
    if (showNoteModal && !d.open) d.showModal();
    if (!showNoteModal && d.open) d.close();
  }, [showNoteModal]);

  useEffect(() => {
    const dialogs = [testimonialDialogRef.current, noteDialogRef.current];
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const handlers = dialogs.map((d) => {
      if (!d) return null;
      const fn = (e: MouseEvent) => {
        if (e.target !== d) return;
        const r = d.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
          d.close();
        }
      };
      d.addEventListener('click', fn);
      return { d, fn };
    });
    return () => {
      handlers.forEach((h) => h && h.d.removeEventListener('click', h.fn));
    };
  }, []);

  const toBoardPercent = (clientX: number, clientY: number) => {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return { x: 50, y: 50 };

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const localX = (clientX - centerX - pan.x) / zoom + rect.width / 2;
    const localY = (clientY - centerY - pan.y) / zoom + rect.height / 2;

    return {
      x: Math.min(92, Math.max(8, Math.round((localX / rect.width) * 100))),
      y: Math.min(88, Math.max(12, Math.round((localY / rect.height) * 100))),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('[data-board-ui]')) return;

    // If in Sign Mode, pressing & holding ANYWHERE on the board starts imprinting right there!
    if (signMode) {
      const pos = toBoardPercent(e.clientX, e.clientY);
      const freshSeed = hashString(`print-${Date.now()}-${pos.x}-${pos.y}`);
      setCapturedSeed(freshSeed);
      setHoldingPos(pos);
      setImprintPct(0);

      holdTweenRef.current?.kill();
      const state = { val: 0 };
      holdTweenRef.current = gsap.to(state, {
        val: 100,
        duration: 1.25,
        ease: 'power1.inOut',
        onUpdate: () => setImprintPct(Math.round(state.val)),
        onComplete: () => {
          setHoldingPos(null);
          setCapturedPos(pos);
          setImprintPct(100);
          setSignMode(false);
          setShowNoteModal(true);
        },
      });
      return;
    }

    if ((e.target as HTMLElement).closest('[data-fp-node]')) return;
    setIsPanning(true);
    panStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPanning) return;
    setPan({
      x: panStartRef.current.panX + (e.clientX - panStartRef.current.x),
      y: panStartRef.current.panY + (e.clientY - panStartRef.current.y),
    });
  };

  const handlePointerUp = () => {
    if (holdingPos && imprintPct < 100) {
      holdTweenRef.current?.kill();
      setHoldingPos(null);
      setImprintPct(0);
    }
    setIsPanning(false);
  };

  const handlePinToBoard = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (saving) return;
    setSaving(true);

    const cleanName = name.trim().slice(0, 26) || 'anon';
    const cleanNote = note.trim().slice(0, 140) || 'just stamped my print.';
    const finalSeed = hashString(`${cleanName}-${capturedSeed}`);
    const posX = capturedPos?.x ?? 50;
    const posY = capturedPos?.y ?? 50;

    let savedEntry: ClubEntry | null = null;
    if (API_BASE) {
      try {
        const res = await fetch(`${API_BASE}/api/fingerprints`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: cleanName,
            note: cleanNote,
            ink,
            seed: finalSeed,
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
        // fallback below
      }
    }

    if (!savedEntry) {
      savedEntry = {
        id: `fp-${Date.now()}`,
        member_no: String(entries.length + 1).padStart(3, '0'),
        name: cleanName,
        note: cleanNote,
        ink,
        seed: finalSeed,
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
    setCapturedPos(null);
    setSaving(false);
    setShowNoteModal(false);
  };

  return (
    <section ref={pageRef} className="min-h-screen py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Top Bar */}
        <div className="club-reveal mb-5 flex flex-wrap items-center justify-between gap-4">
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
              {entries.length} PRINTS ON BOARD
            </span>
          </div>
        </div>

        {/* Excalidraw-Style Whiteboard */}
        <div
          ref={boardRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`club-reveal relative h-[74vh] min-h-[540px] w-full overflow-hidden rounded-lg border-2 border-[#1a1817] bg-[#faf9f6] text-[#1a1817] shadow-2xl select-none touch-none ${
            signMode
              ? 'cursor-crosshair ring-4 ring-[#c81d32]/35'
              : isPanning
              ? 'cursor-grabbing'
              : 'cursor-grab'
          }`}
          style={{
            backgroundImage: 'radial-gradient(#cfc9bc 1.1px, transparent 1.1px)',
            backgroundSize: `${22 * zoom}px ${22 * zoom}px`,
            backgroundPosition: `${pan.x}px ${pan.y}px`,
          }}
        >
          {/* Excalidraw Floating Top Toolbar */}
          <div
            data-board-ui="true"
            className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex flex-wrap items-center justify-center gap-1.5 rounded-lg border border-[#1a1817]/15 bg-white/95 px-2.5 py-1.5 shadow-md backdrop-blur-sm max-w-[94%]"
          >
            {signMode ? (
              <>
                <span className="whitespace-nowrap inline-flex items-center gap-1.5 px-2 font-mono-spec text-[10px] sm:text-[11px] font-bold uppercase text-[#c81d32]">
                  <Fingerprint className="h-3.5 w-3.5 animate-pulse" />
                  {holdingPos
                    ? `IMPRINTING... ${imprintPct}%`
                    : 'PRESS & HOLD ANYWHERE ON BOARD'}
                </span>

                {/* Inline Ink Swatches */}
                <div className="flex items-center gap-1 px-1">
                  {INK_OPTIONS.map((opt) => (
                    <button
                      key={opt.hex}
                      type="button"
                      onClick={() => setInk(opt.hex)}
                      aria-label={`Select ${opt.label} ink`}
                      className={`h-4 w-4 rounded-full border cursor-pointer transition-transform ${
                        ink === opt.hex
                          ? 'scale-125 border-[#1a1817] ring-2 ring-[#1a1817]/30'
                          : 'border-black/25'
                      }`}
                      style={{ backgroundColor: opt.hex }}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    holdTweenRef.current?.kill();
                    setHoldingPos(null);
                    setImprintPct(0);
                    setSignMode(false);
                  }}
                  className="whitespace-nowrap rounded-md border border-[#1a1817]/20 px-2.5 py-1 font-mono-spec text-[10px] font-bold uppercase hover:bg-[#1a1817] hover:text-white cursor-pointer"
                >
                  CANCEL
                </button>
              </>
            ) : (
              <>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 font-mono-spec text-[10px] font-bold uppercase text-[#6e6257]">
                  <Hand className="h-3.5 w-3.5" /> DRAG BOARD
                </span>
                <div className="hidden sm:block h-4 w-px bg-[#1a1817]/15" />
                <button
                  type="button"
                  onClick={() => setSignMode(true)}
                  className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-md bg-[#c81d32] px-3.5 py-1.5 font-mono-spec text-[11px] font-bold uppercase text-white hover:bg-[#1a1817] transition-colors cursor-pointer"
                >
                  <Fingerprint className="h-3.5 w-3.5" /> + SIGN FINGERPRINT
                </button>
              </>
            )}
          </div>

          {/* Board Header Watermark */}
          <div className="pointer-events-none absolute top-4 left-4 z-20 hidden lg:block">
            <div className="font-display text-2xl uppercase text-[#1a1817]/80 leading-none">
              DOIN&apos; COOL THINGS CLUB
            </div>
            <div className="font-mono-spec text-[10px] text-[#6e6257]">
              click any print to read testimonial
            </div>
          </div>

          {/* Pan & Zoom Canvas Layer */}
          <div
            className="relative h-full w-full origin-center transition-transform duration-75"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            }}
          >
            {entries.map((entry) => {
              const inkColor = normalizeBoardInk(entry.ink);
              return (
                <button
                  key={entry.id}
                  data-fp-node="true"
                  type="button"
                  onClick={() => {
                    if (!signMode) setSelected(entry);
                  }}
                  style={{
                    left: `${entry.pos_x}%`,
                    top: `${entry.pos_y}%`,
                  }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center p-2.5 rounded-md border border-transparent hover:border-dashed hover:border-[#2f54eb] hover:bg-[#2f54eb]/5 transition-all hover:scale-110 hover:z-20 cursor-pointer"
                >
                  <FingerprintArt
                    seed={entry.seed}
                    color={inkColor}
                    className="w-16 h-20 sm:w-20 sm:h-24"
                  />
                  <span
                    className="mt-1 font-script-plate text-xl sm:text-2xl leading-none"
                    style={{ color: inkColor }}
                  >
                    {entry.name}
                  </span>
                  <span className="whitespace-nowrap font-mono-spec text-[9px] font-bold text-[#6e6257] opacity-75 group-hover:opacity-100">
                    #{entry.member_no} · read ↗
                  </span>
                </button>
              );
            })}

            {/* Live On-Board Press & Hold Imprinting Visual */}
            {holdingPos && (
              <div
                style={{
                  left: `${holdingPos.x}%`,
                  top: `${holdingPos.y}%`,
                }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center"
              >
                <div className="relative flex h-28 w-24 items-center justify-center rounded-xl border-2 border-dashed border-[#1a1817]/40 bg-white/80 p-2 shadow-lg">
                  <FingerprintArt
                    seed={capturedSeed}
                    color="rgba(26,24,23,0.12)"
                    className="w-20 h-24"
                  />
                  <div className="absolute inset-0 flex items-center justify-center p-2">
                    <FingerprintArt
                      seed={capturedSeed}
                      color={ink}
                      revealPct={imprintPct}
                      className="w-20 h-24"
                    />
                  </div>
                  <div
                    className="absolute left-1 right-1 h-0.5 rounded-full"
                    style={{
                      bottom: `${imprintPct}%`,
                      backgroundColor: ink,
                      boxShadow: `0 0 10px 2px ${ink}`,
                    }}
                  />
                </div>
                <span
                  className="mt-1.5 rounded-full px-2.5 py-0.5 font-mono-spec text-[10px] font-bold text-white"
                  style={{ backgroundColor: ink }}
                >
                  {imprintPct}%
                </span>
              </div>
            )}
          </div>

          {/* Excalidraw Bottom-Left Zoom Controls */}
          <div
            data-board-ui="true"
            className="absolute bottom-4 left-4 z-30 flex items-center gap-1 rounded-lg border border-[#1a1817]/15 bg-white/95 p-1 shadow-md"
          >
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))}
              aria-label="Zoom out"
              className="rounded p-1.5 hover:bg-[#ebe6d8] cursor-pointer"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="px-2 font-mono-spec text-[11px] font-bold">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.15).toFixed(2)))}
              aria-label="Zoom in"
              className="rounded p-1.5 hover:bg-[#ebe6d8] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              aria-label="Reset view"
              className="rounded p-1.5 hover:bg-[#ebe6d8] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Step 2 Modal: "Wanna add a note?" after on-board imprint */}
      <dialog
        ref={noteDialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="note-modal-title"
        onClose={() => {
          setShowNoteModal(false);
          setCapturedPos(null);
        }}
        className="w-full"
      >
        <form
          onSubmit={handlePinToBoard}
          className="border-2 border-[#1a1817] bg-[#faf9f6] p-6 sm:p-7 text-[#1a1817] shadow-2xl"
        >
          <div className="mb-4 flex items-center justify-between border-b border-[#1a1817]/15 pb-3">
            <div>
              <span className="inline-flex items-center gap-1 font-mono-spec text-[10px] font-bold uppercase tracking-widest text-[#2eb872]">
                <Check className="h-3.5 w-3.5" /> PRINT IMPRINTED
              </span>
              <h1 id="note-modal-title" className="font-display text-3xl uppercase leading-none mt-0.5">
                WANNA ADD A NOTE?
              </h1>
            </div>
            <button
              type="button"
              onClick={() => noteDialogRef.current?.close()}
              aria-label="Close note modal"
              className="border border-[#1a1817]/25 p-2 hover:bg-[#1a1817] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mb-4 flex items-center gap-4 border border-[#1a1817]/15 bg-white p-3">
            <FingerprintArt seed={capturedSeed} color={ink} className="w-12 h-14 shrink-0" />
            <div className="text-xs text-[#6e6257]">
              Stamped on the board! Add your name &amp; a short note, or leave it anonymous.
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="club-name"
                className="block font-mono-spec text-[10px] font-bold uppercase tracking-wider text-[#6e6257] mb-1"
              >
                NAME / HANDLE (OPTIONAL)
              </label>
              <input
                id="club-name"
                type="text"
                autoFocus
                maxLength={26}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="@someone (defaults to anon)"
                className="w-full border border-[#1a1817]/25 bg-white px-3.5 py-2.5 text-sm text-[#1a1817] focus:border-[#c81d32] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="club-note"
                className="block font-mono-spec text-[10px] font-bold uppercase tracking-wider text-[#6e6257] mb-1"
              >
                TESTIMONIAL / NOTE (OPTIONAL)
              </label>
              <textarea
                id="club-note"
                rows={2}
                maxLength={140}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="drop a hi, feedback, or a 5-star movie..."
                className="w-full resize-none border border-[#1a1817]/25 bg-white px-3.5 py-2.5 text-sm text-[#1a1817] focus:border-[#c81d32] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-full bg-[#c81d32] py-2.5 px-5 font-mono-spec text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1a1817] transition-colors cursor-pointer"
            >
              {saving ? 'SAVING...' : 'SAVE TO WHITEBOARD'}
            </button>
          </div>
        </form>
      </dialog>

      {/* Testimonial Reader Dialog */}
      <dialog
        ref={testimonialDialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="testimonial-title"
        onClose={() => setSelected(null)}
        className="w-full"
      >
        {selected && (
          <div className="border-2 border-[#1a1817] bg-[#faf9f6] p-6 sm:p-8 text-[#1a1817] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#1a1817]/15 pb-4 mb-5">
              <div className="flex items-center gap-4">
                <div className="border border-[#1a1817]/15 bg-white p-2">
                  <FingerprintArt
                    seed={selected.seed}
                    color={normalizeBoardInk(selected.ink)}
                    className="w-14 h-16"
                  />
                </div>
                <div>
                  <span
                    className="font-mono-spec text-[11px] font-bold uppercase tracking-widest"
                    style={{ color: normalizeBoardInk(selected.ink) }}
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
                onClick={() => testimonialDialogRef.current?.close()}
                aria-label="Close testimonial"
                className="border border-[#1a1817]/25 p-2 hover:bg-[#1a1817] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <blockquote className="text-lg sm:text-2xl leading-relaxed text-[#1a1817]">
              &ldquo;{selected.note}&rdquo;
            </blockquote>

            <div className="mt-6 font-mono-spec text-[10px] uppercase text-[#6e6257]">
              DOIN&apos; COOL THINGS CLUB · STAMPED ON WHITEBOARD
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
