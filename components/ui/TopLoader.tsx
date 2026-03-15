'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

interface TopLoaderProps {
  color?: string;
  height?: number;
  speed?: number;
}

export default function TopLoader({
  color = '#f59e0b',
  height = 3,
  speed = 200,
}: TopLoaderProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);
  const progressRef = useRef(0);

  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setWidth = (w: number) => {
    if (!barRef.current) return;
    progressRef.current = w;
    barRef.current.style.width = `${w}%`;
    barRef.current.style.opacity = '1';
  };

  const start = () => {
    if (!barRef.current) return;

    // Reset
    barRef.current.style.transition = 'none';
    setWidth(0);

    let current = 0;

    const tick = () => {
      // Ease: fast at start, slows down near 90%
      const inc =
        current < 20 ? 8 :
        current < 50 ? 4 :
        current < 80 ? 2 :
        current < 90 ? 0.5 : 0;

      current = Math.min(current + inc, 90);

      if (barRef.current) {
        barRef.current.style.transition = `width ${speed}ms ease`;
        setWidth(current);
      }

      if (current < 90) {
        timerRef.current = setTimeout(() => {
          rafRef.current = requestAnimationFrame(tick);
        }, speed);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const done = () => {
    if (!barRef.current) return;

    if (timerRef.current) clearTimeout(timerRef.current);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    barRef.current.style.transition = `width 200ms ease`;
    setWidth(100);

    setTimeout(() => {
      if (barRef.current) {
        barRef.current.style.transition = 'opacity 300ms ease';
        barRef.current.style.opacity = '0';
        setTimeout(() => {
          if (barRef.current) {
            barRef.current.style.transition = 'none';
            barRef.current.style.width = '0%';
          }
        }, 300);
      }
    }, 200);
  };

  // يشتغل عند تغيير الـ route
  useEffect(() => {
    start();
    const t = setTimeout(done, 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, searchParams]);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        pointerEvents: 'none',
        height: `${height}px`,
      }}
    >
      {/* Bar */}
      <div
        ref={barRef}
        style={{
          height: '100%',
          width: '0%',
          opacity: 0,
          background: color,
          borderRadius: '0 2px 2px 0',
          boxShadow: `0 0 8px ${color}80`,
          transition: 'none',
        }}
      />

      {/* Glow tip */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          height: `${height}px`,
          width: '80px',
          background: `linear-gradient(to left, ${color}, transparent)`,
          opacity: 0.6,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}