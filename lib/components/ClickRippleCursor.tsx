"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface ClickRippleCursorProps {
  children: ReactNode;
  color?: string; // ripple ring color
  className?: string;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

export function ClickRippleCursor({
  children,
  color = "#6366f1",
  className = "",
}: ClickRippleCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chargeRef = useRef<HTMLDivElement>(null);
  const pressStartRef = useRef(0);
  const idRef = useRef(0);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const local = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const spawn = (x: number, y: number, size: number) => {
    const id = idRef.current++;
    setRipples((prev) => [...prev, { id, x, y, size }]);
  };

  // Press starts a charging ring that grows under the cursor
  const handlePointerDown = (e: React.PointerEvent) => {
    if (reduceMotion) return;
    const p = local(e.clientX, e.clientY);
    if (!p) return;
    pressStartRef.current = performance.now();

    const charge = chargeRef.current;
    if (charge) {
      charge.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) scale(0.2)`;
      charge.style.opacity = "0.9";
      // Force a reflow so the transition runs from the small scale
      void charge.offsetWidth;
      charge.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) scale(1)`;
    }
  };

  // Release fires a wave sized by how long the press was held
  const handlePointerUp = (e: React.PointerEvent) => {
    if (reduceMotion) return;
    const p = local(e.clientX, e.clientY);
    const charge = chargeRef.current;
    if (charge) charge.style.opacity = "0";
    if (!p) return;

    const held = performance.now() - pressStartRef.current;
    const size = Math.min(140 + held * 0.45, 460);
    spawn(p.x, p.y, size);
  };

  // Keyboard: Enter/Space ripples from the center of the focused element
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (reduceMotion) return;
    if (e.key !== "Enter" && e.key !== " ") return;
    const el = e.target as HTMLElement;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const r = el.getBoundingClientRect();
    e.preventDefault();
    spawn(
      r.left - rect.left + r.width / 2,
      r.top - rect.top + r.height / 2,
      Math.max(r.width, r.height) * 1.6
    );
  };

  const remove = (id: number) =>
    setRipples((prev) => prev.filter((r) => r.id !== id));

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        if (chargeRef.current) chargeRef.current.style.opacity = "0";
      }}
      onKeyDown={handleKeyDown}
    >
      <style>{`
        @keyframes rippleOut {
          from { transform: translate(-50%, -50%) scale(0); opacity: 0.8; }
          to   { transform: translate(-50%, -50%) scale(1); opacity: 0; }
        }
        @keyframes rippleEcho {
          0%   { transform: translate(-50%, -50%) scale(0); opacity: 0; }
          25%  { opacity: 0.5; }
          100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
        }
      `}</style>

      {children}

      {/* Charging ring while the pointer is held down */}
      <div
        ref={chargeRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40 w-16 h-16 rounded-full border-2 opacity-0"
        style={{
          borderColor: color,
          transition: "transform 1s cubic-bezier(0.4, 0, 0.6, 1), opacity 0.25s ease",
        }}
      />

      {/* Concurrent ripples — each cleans itself up when its animation ends */}
      {ripples.map((r) => (
        <div
          key={r.id}
          aria-hidden="true"
          className="pointer-events-none absolute z-40"
          style={{ left: r.x, top: r.y }}
        >
          {/* main ring */}
          <span
            className="absolute rounded-full border-2"
            style={{
              width: r.size,
              height: r.size,
              borderColor: color,
              animation: "rippleOut 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
            }}
            onAnimationEnd={() => remove(r.id)}
          />
          {/* echo ring, slightly delayed and thinner */}
          <span
            className="absolute rounded-full border"
            style={{
              width: r.size * 1.35,
              height: r.size * 1.35,
              borderColor: color,
              animation:
                "rippleEcho 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.08s forwards",
            }}
          />
        </div>
      ))}
    </div>
  );
}
