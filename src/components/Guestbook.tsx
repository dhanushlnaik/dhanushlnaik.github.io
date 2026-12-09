import { useEffect, useState } from 'react';
import { Send } from 'lucide-react';

interface GuestbookEntry {
  id: string;
  name: string;
  note: string;
  stamp: string;
  date: string;
  color: string;
}

const STAMPS = ['⚡', '💿', '🎬', '🐈', '🔥'];
const CARD_COLORS = ['#f2c94c', '#f4b8c8', '#f2efe9', '#2f54eb', '#e83e52'];

const SEED_ENTRIES: GuestbookEntry[] = [
  {
    id: 'seed-1',
    name: 'dhanush',
    note: 'welcome to the club. leave a note, a movie rec, or say hi.',
    stamp: '⚡',
    date: 'DEC 2026',
    color: '#f2c94c',
  },
  {
    id: 'seed-2',
    name: 'anon dev',
    note: 'came for EIPsInsight lore, stayed for the spinning cat.',
    stamp: '🐈',
    date: 'DEC 2026',
    color: '#f2efe9',
  },
  {
    id: 'seed-3',
    name: 'cinema kid',
    note: '5 stars on The Prestige is objectively the only correct take.',
    stamp: '🎬',
    date: 'DEC 2026',
    color: '#f4b8c8',
  },
];

const STORAGE_KEY = 'tatsui_club_guestbook_v1';

export function Guestbook() {
  const [entries, setEntries] = useState<GuestbookEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GuestbookEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return SEED_ENTRIES;
  });

  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [stamp, setStamp] = useState('⚡');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // ignore
    }
  }, [entries]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanNote = note.trim();
    if (!cleanName || !cleanNote) return;

    const color = CARD_COLORS[entries.length % CARD_COLORS.length];
    const next: GuestbookEntry = {
      id: `note-${Date.now()}`,
      name: cleanName.slice(0, 28),
      note: cleanNote.slice(0, 140),
      stamp,
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase(),
      color,
    };

    setEntries((prev) => [next, ...prev]);
    setName('');
    setNote('');
  };

  return (
    <section id="guestbook" className="relative border-b border-white/10 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-4">
          <div>
            <span className="font-mono-spec text-[11px] font-bold uppercase tracking-widest text-[#f2c94c]">
              06 // DOIN&apos; COOL THINGS CLUB
            </span>
            <h2 className="mt-1 font-display text-5xl sm:text-7xl uppercase leading-none text-[#f2efe9]">
              SIGN THE BOOK
            </h2>
          </div>

          <span className="border border-white/20 bg-[#181818] px-3.5 py-1.5 font-mono-spec text-xs font-bold text-[#f2c94c]">
            {entries.length} NOTES PINNED
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="card-texture border border-white/20 p-5 sm:p-6 lg:col-span-4"
          >
            <div className="font-mono-spec text-xs font-bold uppercase tracking-wider text-[#e83e52] mb-4">
              LEAVE A NOTE
            </div>

            <div className="space-y-3">
              <div>
                <label htmlFor="gb-name" className="block font-mono-spec text-[10px] uppercase text-[#9e9a93] mb-1">
                  YOUR NAME / HANDLE
                </label>
                <input
                  id="gb-name"
                  type="text"
                  required
                  maxLength={28}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="@someone"
                  className="w-full border border-white/20 bg-[#111111] px-3 py-2 text-sm text-[#f2efe9] placeholder:text-[#6e6257] focus:border-[#f2c94c] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="gb-note" className="block font-mono-spec text-[10px] uppercase text-[#9e9a93] mb-1">
                  NOTE / MOVIE REC
                </label>
                <textarea
                  id="gb-note"
                  required
                  rows={3}
                  maxLength={140}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="drop a quick hi or a 5-star movie..."
                  className="w-full resize-none border border-white/20 bg-[#111111] px-3 py-2 text-sm text-[#f2efe9] placeholder:text-[#6e6257] focus:border-[#f2c94c] focus:outline-none"
                />
              </div>

              <div>
                <span className="block font-mono-spec text-[10px] uppercase text-[#9e9a93] mb-1.5">
                  PICK A STAMP
                </span>
                <div className="flex gap-2">
                  {STAMPS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStamp(s)}
                      className={`h-9 w-9 border text-base cursor-pointer transition-colors ${
                        stamp === s
                          ? 'border-[#f2c94c] bg-[#f2c94c]/20'
                          : 'border-white/15 bg-[#111111] hover:border-white/40'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e83e52] py-2.5 font-mono-spec text-xs font-bold uppercase tracking-wider text-white hover:bg-[#f2c94c] hover:text-[#111111] transition-colors cursor-pointer"
              >
                PIN TO WALL <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>

          {/* Pinned Notes Wall */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {entries.map((entry) => {
              const isDarkCard = entry.color === '#2f54eb' || entry.color === '#e83e52';
              return (
                <div
                  key={entry.id}
                  className="relative border border-black/30 p-4 shadow-lg"
                  style={{
                    backgroundColor: entry.color,
                    color: isDarkCard ? '#f2efe9' : '#111111',
                  }}
                >
                  <div className="flex items-center justify-between border-b border-current/20 pb-2 mb-2.5">
                    <span className="font-mono-spec text-xs font-bold uppercase">
                      {entry.stamp} {entry.name}
                    </span>
                    <span className="font-mono-spec text-[10px] opacity-75">{entry.date}</span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed">{entry.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
