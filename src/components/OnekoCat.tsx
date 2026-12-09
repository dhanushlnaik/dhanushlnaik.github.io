import { useEffect, useRef } from 'react';

const SPRITE_SETS: Record<string, [number, number][]> = {
  idle: [[-3, -3]],
  alert: [[-7, -3]],
  tired: [[-3, -2]],
  sleeping: [[-2, 0], [-2, -1]],
  N: [[-1, -2], [-1, -3]],
  NE: [[0, -2], [0, -3]],
  E: [[-3, 0], [-3, -1]],
  SE: [[-5, -1], [-5, -2]],
  S: [[-6, -3], [-7, -2]],
  SW: [[-5, -3], [-6, -1]],
  W: [[-4, -2], [-4, -3]],
  NW: [[-1, 0], [-1, -1]],
};

export function OnekoCat({ enabled }: { enabled: boolean }) {
  const nekoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const el = nekoRef.current;
    if (!el) return;

    let nekoX = 48;
    let nekoY = 84;
    let mouseX = 48;
    let mouseY = 84;
    let frameCount = 0;
    let idleTime = 0;
    let idleAnimation: string | null = null;
    let idleAnimFrame = 0;

    const setSprite = (name: string, frame: number) => {
      const set = SPRITE_SETS[name] || SPRITE_SETS.idle;
      const sprite = set[frame % set.length];
      el.style.backgroundPosition = `${sprite[0] * 32}px ${sprite[1] * 32}px`;
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const interval = window.setInterval(() => {
      frameCount += 1;
      const diffX = nekoX - mouseX;
      const diffY = nekoY - mouseY;
      const distance = Math.hypot(diffX, diffY);

      if (distance < 10 || distance < 48) {
        idleTime += 1;
        if (idleTime > 10 && Math.floor(Math.random() * 200) === 0 && !idleAnimation) {
          idleAnimation = 'sleeping';
        }
        if (idleAnimation === 'sleeping') {
          if (idleAnimFrame < 8) {
            setSprite('tired', 0);
          } else {
            setSprite('sleeping', Math.floor(idleAnimFrame / 4));
          }
          idleAnimFrame += 1;
          if (idleAnimFrame > 192) {
            idleAnimation = null;
            idleAnimFrame = 0;
          }
        } else {
          setSprite('idle', 0);
        }
        return;
      }

      idleAnimation = null;
      idleAnimFrame = 0;
      if (idleTime > 1) {
        setSprite('alert', 0);
        idleTime = Math.min(idleTime, 7) - 1;
        return;
      }

      let dir = '';
      dir += diffY / distance > 0.5 ? 'N' : '';
      dir += diffY / distance < -0.5 ? 'S' : '';
      dir += diffX / distance > 0.5 ? 'W' : '';
      dir += diffX / distance < -0.5 ? 'E' : '';
      setSprite(dir || 'idle', frameCount);

      nekoX -= (diffX / distance) * 10;
      nekoY -= (diffY / distance) * 10;
      nekoX = Math.min(Math.max(16, nekoX), window.innerWidth - 16);
      nekoY = Math.min(Math.max(16, nekoY), window.innerHeight - 16);

      el.style.left = `${nekoX - 16}px`;
      el.style.top = `${nekoY - 16}px`;
    }, 100);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.clearInterval(interval);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={nekoRef}
      aria-hidden="true"
      className="pointer-events-none fixed z-50 hidden md:block"
      style={{
        width: '32px',
        height: '32px',
        left: '32px',
        top: '68px',
        backgroundImage: 'url(/oneko/oneko.gif)',
        imageRendering: 'pixelated',
      }}
    />
  );
}
