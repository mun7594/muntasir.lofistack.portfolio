"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface SquishyCursorProps {
  children: ReactNode;
  size?: number; // resting diameter in px
  color?: string;
  className?: string;
}

export function SquishyCursor({
  children,
  size = 40,
  color = "#6366f1",
  className = "",
}: SquishyCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const pressedRef = useRef(false);
  const releaseAtRef = useRef(0);
  const rafRef = useRef(0);
  const runningRef = useRef(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(
      window.matchMedia("(pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const render = () => {
    const blob = blobRef.current;
    if (!blob) return;
    const { x, y } = posRef.current;
    let sx = 1;
    let sy = 1;

    if (pressedRef.current) {
      // Held down: squashed flat, like a gel ball under a thumb
      sx = 1.45;
      sy = 0.55;
    } else if (releaseAtRef.current) {
      // Released: damped oscillation — overshoots tall-thin, then
      // wide-short, settling as the amplitude decays
      const t = (performance.now() - releaseAtRef.current) / 1000;
      const amp = 0.45 * Math.exp(-7 * t);
      const wobble = amp * Math.sin(t * 34);
      sx = 1 - wobble;
      sy = 1 + wobble;
      if (t > 0.9) {
        releaseAtRef.current = 0;
        sx = 1;
        sy = 1;
      }
    }

    blob.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${sx}, ${sy})`;

    // Keep ticking only while there is something to animate
    if (pressedRef.current || releaseAtRef.current) {
      rafRef.current = requestAnimationFrame(render);
    } else {
      runningRef.current = false;
    }
  };

  const ensureLoop = () => {
    if (!runningRef.current) {
      runningRef.current = true;
      rafRef.current = requestAnimationFrame(render);
    }
  };

  const local = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    posRef.current = local(e);
    if (blobRef.current) blobRef.current.style.opacity = "1";
    // Idle movement needs no loop — one direct write is enough
    if (!runningRef.current) render();
  };

  const handleMouseDown = () => {
    pressedRef.current = true;
    releaseAtRef.current = 0;
    ensureLoop();
  };

  const handleMouseUp = () => {
    if (!pressedRef.current) return;
    pressedRef.current = false;
    releaseAtRef.current = performance.now();
    ensureLoop();
  };

  const handleMouseLeave = () => {
    pressedRef.current = false;
    releaseAtRef.current = 0;
    if (blobRef.current) blobRef.current.style.opacity = "0";
  };

  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden cursor-none [&_*]:cursor-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    >
      {children}

      <div
        ref={blobRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40 rounded-full opacity-0"
        style={{
          width: size,
          height: size,
          backgroundColor: color,
          boxShadow: `inset 0 -4px 10px rgba(0,0,0,0.18), inset 0 4px 10px rgba(255,255,255,0.35)`,
          transition: "opacity 0.2s ease",
        }}
      />
    </div>
  );
}
