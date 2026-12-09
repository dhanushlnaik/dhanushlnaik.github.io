import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]');
      setLabel(target ? target.getAttribute('data-cursor') : null);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      animate={{
        x: pos.x - (label ? 28 : 7),
        y: pos.y - (label ? 14 : 7),
        scale: label ? 1 : 0.85,
      }}
      transition={{ type: 'spring', stiffness: 550, damping: 35, mass: 0.35 }}
      className="pointer-events-none fixed left-0 top-0 z-50 hidden md:block"
    >
      {label ? (
        <div className="rounded-full border border-[#1a1817] bg-[#f2c94c] px-3 py-1 font-mono-tech text-[10px] font-bold tracking-wider text-[#1a1817] shadow-sm">
          {label}
        </div>
      ) : (
        <div className="h-3.5 w-3.5 rounded-full border border-[#1a1817] bg-[#b8332a]/85" />
      )}
    </motion.div>
  );
}
