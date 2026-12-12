'use client';

import { useEffect, useRef } from 'react';

export default function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let rafId = null;
    let x = -1000;
    let y = -1000;

    const update = () => {
      if (glowRef.current) {
        glowRef.current.style.setProperty('--cursor-x', `${x}px`);
        glowRef.current.style.setProperty('--cursor-y', `${y}px`);
        glowRef.current.style.opacity = '1';
      }
      rafId = null;
    };

    const handleMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    const handleLeave = () => {
      if (glowRef.current) {
        glowRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
