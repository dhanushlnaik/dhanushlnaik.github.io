import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, Check, Crosshair, Fingerprint, Hand, Minus, Plus, RotateCcw, X } from 'lucide-react';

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
  { label: 'INK BLACK', hex: '#1a1817' },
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
  const [placingMode, setPlacingMode] = useState(false);
  const [targetPos, setTargetPos] = useState<{ x: number; y: number } | null>(null);
  const [showScanner, setShowScanner] = useState(false);

  // Two-step scanner state: 'hold' -> 'details'
  const [scanStep, setScanStep] = useState<'hold' | 'details'>('hold');
  const [holding, setHolding] = useState(false);
  const [imprintPct, setImprintPct] = useState(0);
  const [capturedSeed, setCapturedSeed] = useState<number>(() => hashString(`${Date.now()}`));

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
  const scannerDialogRef = useRef<HTMLDialogElement>(null);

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
    const d = scannerDialogRef.current;
    if (!d) return;
    if (showScanner && !d.open) d.showModal();
    if (!showScanner && d.open) d.close();
  }, [showScanner]);

  useEffect(() => {
    const dialogs = [testimonialDialogRef.current, scannerDialogRef.current];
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

  const openScannerModal = (pos?: { x: number; y: number }) => {
    setTargetPos(pos ?? null);
    setScanStep('hold');
    setHolding(false);
    setImprintPct(0);
    setCapturedSeed(hashString(`print-${Date.now()}`));
    setShowScanner(true);
  };

  const handleBoardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!placingMode) return;
    if ((e.target as HTMLElement).closest('[data-board-ui]')) return;
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const localX = (e.clientX - centerX - pan.x) / zoom + rect.width / 2;
    const localY = (e.clientY - centerY - pan.y) / zoom + rect.height / 2;

    const pctX = Math.min(92, Math.max(8, Math.round((localX / rect.width) * 100)));
    const pctY = Math.min(88, Math.max(12, Math.round((localY / rect.height) * 100)));

    setPlacingMode(false);
    openScannerModal({ x: pctX, y: pctY });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (placingMode) return;
    if (
      (e.target as HTMLElement).closest('[data-fp-node]') ||
      (e.target as HTMLElement).closest('[data-board-ui]')
    ) {
      return;
    }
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

  const handlePointerUp = () => setIsPanning(false);

  // Hold-to-Imprint handlers
  const startHold = () => {
    if (scanStep !== 'hold') return;
    setHolding(true);
    holdTweenRef.current?.kill();

    const state = { val: imprintPct };
    holdTweenRef.current = gsap.to(state, {
      val: 100,
      duration: 1.35 * (1 - imprintPct / 100),
      ease: 'power1.inOut',
      onUpdate: () => setImprintPct(Math.round(state.val)),
      onComplete: () => {
        setHolding(false);
        setImprintPct(100);
        setTimeout(() => setScanStep('details'), 260);
      },
    });
  };

  const cancelHold = () => {
    if (scanStep !== 'hold' || imprintPct >= 100) return;
    setHolding(false);
    holdTweenRef.current?.kill();

    const state = { val: imprintPct };
    holdTweenRef.current = gsap.to(state, {
      val: 0,
      duration: 0.35,
      ease: 'power2.out',
      onUpdate: () => setImprintPct(Math.round(state.val)),
    });
  };

  const handlePinToBoard = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (saving) return;
    setSaving(true);

    const cleanName = name.trim().slice(0, 26) || 'anon';
    const cleanNote = note.trim().slice(0, 140) || 'just stamped my print.';
    const finalSeed = hashString(`${cleanName}-${capturedSeed}`);
    const posX = targetPos?.x ?? (14 + (finalSeed % 72));
    const posY = targetPos?.y ?? (16 + ((finalSeed >> 6) % 68));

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
    setTargetPos(null);
    setSaving(false);
    setShowScanner(false);
    setSelected(savedEntry);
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

        {/* Excalidraw-Style Actual Whiteboard */}
        <div
          ref={boardRef}
          onClick={handleBoardClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={`club-reveal relative h-[74vh] min-h-[540px] w-full overflow-hidden rounded-lg border-2 border-[#1a1817] bg-[#faf9f6] text-[#1a1817] shadow-2xl select-none ${
            placingMode
              ? 'cursor-crosshair ring-4 ring-[#c81d32]/40'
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
            className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 rounded-lg border border-[#1a1817]/15 bg-white/95 px-2.5 py-1.5 shadow-md backdrop-blur-sm"
          >
            {placingMode ? (
              <>
                <span className="whitespace-nowrap inline-flex items-center gap-1.5 px-2 font-mono-spec text-[11px] font-bold uppercase text-[#c81d32]">
                  <Crosshair className="h-3.5 w-3.5 animate-pulse" /> TAP ANYWHERE ON BOARD TO PLACE
                </span>
                <button
                  type="button"
                  onClick={() => setPlacingMode(false)}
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
                  onClick={() => setPlacingMode(true)}
                  className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-md bg-[#c81d32] px-3.5 py-1.5 font-mono-spec text-[11px] font-bold uppercase text-white hover:bg-[#1a1817] transition-colors cursor-pointer"
                >
                  <Fingerprint className="h-3.5 w-3.5" /> + SIGN FINGERPRINT
                </button>
              </>
            )}
          </div>

          {/* Board Header Watermark */}
          <div className="pointer-events-none absolute top-4 left-4 z-20 hidden md:block">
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
                    if (!placingMode) setSelected(entry);
                  }}
                  style={{
                    left: `${entry.pos_x}%`,
                    top: `${entry.pos_y}%`,
                  }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center p-2.5 rounded-md border border-transparent hover:border-dashed hover:border-[#2f54eb] hover:bg-[#2f54eb]/5 transition-all hover:scale-110 hover:z-20 cursor-pointer"
                >
                  <FingerprintArt seed={entry.seed} color={inkColor} className="w-16 h-20 sm:w-20 sm:h-24" />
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

      {/* Hold-to-Imprint Biometric Scanner Modal */}
      <dialog
        ref={scannerDialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="scanner-title"
        onClose={() => {
          holdTweenRef.current?.kill();
          setShowScanner(false);
          setTargetPos(null);
        }}
        className="w-full"
      >
        <div className="border-2 border-[#1a1817] bg-[#faf9f6] p-6 sm:p-7 text-[#1a1817] shadow-2xl">
          <div className="mb-5 flex items-center justify-between border-b border-[#1a1817]/15 pb-3">
            <div>
              <span className="font-mono-spec text-[10px] font-bold uppercase tracking-widest text-[#c81d32]">
                {scanStep === 'hold'
                  ? `STEP 1/2 · BIOMETRIC IMPRINT ${targetPos ? `(${targetPos.x}%, ${targetPos.y}%)` : ''}`
                  : 'STEP 2/2 · PRINT CAPTURED'}
              </span>
              <h1 id="scanner-title" className="font-display text-3xl uppercase leading-none mt-0.5">
                {scanStep === 'hold' ? 'HOLD TO IMPRINT' : 'WANNA ADD A NOTE?'}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => scannerDialogRef.current?.close()}
              aria-label="Close scanner"
              className="border border-[#1a1817]/25 p-2 hover:bg-[#1a1817] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {scanStep === 'hold' ? (
            <div className="space-y-5">
              <div>
                <span className="block font-mono-spec text-[10px] font-bold uppercase tracking-wider text-[#6e6257] mb-1.5">
                  PICK YOUR INK COLOR
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {INK_OPTIONS.map((opt) => (
                    <button
                      key={opt.hex}
                      type="button"
                      onClick={() => setInk(opt.hex)}
                      className={`flex items-center gap-1.5 border px-2.5 py-1 font-mono-spec text-[10px] font-bold cursor-pointer ${
                        ink === opt.hex
                          ? 'border-[#1a1817] bg-[#1a1817] text-white'
                          : 'border-[#1a1817]/20 bg-white text-[#1a1817]'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: opt.hex }}
                      />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Press-and-Hold Fingerprint Pad */}
              <button
                type="button"
                onPointerDown={startHold}
                onPointerUp={cancelHold}
                onPointerLeave={cancelHold}
                onPointerCancel={cancelHold}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    startHold();
                  }
                }}
                onKeyUp={cancelHold}
                className="relative flex w-full flex-col items-center justify-center overflow-hidden border-2 border-dashed border-[#1a1817]/30 bg-white py-8 px-4 text-center select-none touch-none hover:border-[#c81d32] transition-colors cursor-pointer"
              >
                <div className="relative flex h-36 w-32 items-center justify-center rounded-2xl border border-[#1a1817]/15 bg-[#faf9f6] p-3 overflow-hidden">
                  {/* Faint ghost guide */}
                  <FingerprintArt
                    seed={capturedSeed}
                    color="rgba(26, 24, 23, 0.12)"
                    className="w-24 h-28"
                  />

                  {/* Slowly imprinting colored ridges */}
                  <div className="absolute inset-0 flex items-center justify-center p-3">
                    <FingerprintArt
                      seed={capturedSeed}
                      color={ink}
                      revealPct={imprintPct}
                      className="w-24 h-28"
                    />
                  </div>

                  {/* Active laser line at the imprint edge */}
                  {holding && imprintPct < 100 && (
                    <div
                      className="pointer-events-none absolute left-2 right-2 h-0.5 rounded-full"
                      style={{
                        bottom: `${imprintPct}%`,
                        backgroundColor: ink,
                        boxShadow: `0 0 12px 3px ${ink}`,
                      }}
                    />
                  )}
                </div>

                {/* Progress Bar */}
                <div className="mt-4 h-1.5 w-48 overflow-hidden rounded-full bg-[#1a1817]/10">
                  <div
                    className="h-full transition-all duration-75"
                    style={{ width: `${imprintPct}%`, backgroundColor: ink }}
                  />
                </div>

                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#1a1817] px-5 py-2 font-mono-spec text-[11px] font-bold uppercase tracking-wider text-white">
                  <Fingerprint className="h-3.5 w-3.5" />
                  {imprintPct >= 100
                    ? 'IMPRINTED!'
                    : holding
                    ? `IMPRINTING... ${imprintPct}%`
                    : 'PRESS & HOLD TO SIGN'}
                </span>
              </button>
            </div>
          ) : (
            <form onSubmit={handlePinToBoard} className="space-y-4">
              <div className="flex items-center gap-4 border border-[#1a1817]/15 bg-white p-3">
                <FingerprintArt seed={capturedSeed} color={ink} className="w-12 h-14 shrink-0" />
                <div>
                  <div className="inline-flex items-center gap-1 font-mono-spec text-[10px] font-bold uppercase text-[#2eb872]">
                    <Check className="h-3.5 w-3.5" /> FINGERPRINT READY
                  </div>
                  <div className="text-xs text-[#6e6257]">
                    Add your name &amp; a short note, or pin it anonymously.
                  </div>
                </div>
              </div>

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

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 rounded-full bg-[#c81d32] py-2.5 px-5 font-mono-spec text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1a1817] transition-colors cursor-pointer"
                >
                  {saving ? 'PINNING...' : 'PIN TO WHITEBOARD'}
                </button>
              </div>
            </form>
          )}
        </div>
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
