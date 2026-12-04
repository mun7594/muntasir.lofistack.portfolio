"use client";

import { useRef, ReactNode } from "react";

interface FlashlightCursorProps {
  children: ReactNode; // the dark scene being lit
  beamRadius?: number; // beam size in px
  className?: string;
}

export function FlashlightCursor({
  children,
  beamRadius = 170,
  className = "",
}: FlashlightCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });

  const setBeam = (x: number, y: number, r: number) => {
    const el = containerRef.current;
    if (!el) return;
    posRef.current = { x, y };
    el.style.setProperty("--fx", `${x}px`);
    el.style.setProperty("--fy", `${y}px`);
    el.style.setProperty("--beam", `${r}px`);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setBeam(e.clientX - rect.left, e.clientY - rect.top, beamRadius);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || e.touches.length === 0) return;
    const t = e.touches[0];
    setBeam(t.clientX - rect.left, t.clientY - rect.top, beamRadius);
  };

  const lightsOut = () => {
    const el = containerRef.current;
    if (el) el.style.setProperty("--beam", "0px");
  };

  // Keyboard: focus turns the light on at center, arrows steer the beam
  const handleFocus = () => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setBeam(rect.width / 2, rect.height / 2, beamRadius);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const step = 24;
    let { x, y } = posRef.current;

    if (e.key === "ArrowLeft") x -= step;
    else if (e.key === "ArrowRight") x += step;
    else if (e.key === "ArrowUp") y -= step;
    else if (e.key === "ArrowDown") y += step;
    else if (e.key === "Escape") {
      lightsOut();
      return;
    } else return;

    e.preventDefault();
    setBeam(x, y, beamRadius);
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-gray-950 cursor-none select-none outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber-400 ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={lightsOut}
      onTouchMove={handleTouchMove}
      onTouchEnd={lightsOut}
      onFocus={handleFocus}
      onBlur={lightsOut}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="group"
      aria-label="Flashlight area — focus and use arrow keys to steer the beam, Escape for lights out"
    >
      <style>{`
        @keyframes flashlightFlicker {
          0%, 100% { opacity: 1; }
          92% { opacity: 1; }
          93% { opacity: 0.75; }
          94% { opacity: 1; }
          97% { opacity: 0.85; }
          98% { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .flashlight-core { animation: none !important; }
        }
      `}</style>

      {/* The scene — always in the DOM, sitting in the dark */}
      {children}

      {/* Darkness blanket with a soft beam-shaped hole */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle var(--beam, 0px) at var(--fx, 50%) var(--fy, 45%), transparent 0%, rgba(2, 6, 23, 0.55) 55%, rgba(2, 6, 23, 0.97) 100%)",
        }}
      />

      {/* Warm flickering core of the beam */}
      <div
        className="flashlight-core absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle calc(var(--beam, 0px) * 0.7) at var(--fx, 50%) var(--fy, 45%), rgba(255, 214, 130, 0.16), transparent 70%)",
          animation: "flashlightFlicker 4s infinite",
        }}
      />

      {/* Always-visible hint */}
      <p
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-gray-500 text-xs pointer-events-none"
        aria-hidden="true"
      >
        🔦 shine your light
      </p>
    </div>
  );
}
