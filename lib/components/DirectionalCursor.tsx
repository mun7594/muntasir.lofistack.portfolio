"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface DirectionalCursorProps {
  children: ReactNode; // mark zones with data-direction="left|right|up|down|<deg>"
  className?: string;
}

const NAMED: Record<string, number> = {
  right: 0,
  down: 90,
  left: 180,
  up: 270,
};

export function DirectionalCursor({
  children,
  className = "",
}: DirectionalCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  // Accumulated angle so the arrow always turns the SHORT way round
  const angleRef = useRef(0);
  const [active, setActive] = useState(false);
  const [fine, setFine] = useState(false);

  useEffect(() => {
    setFine(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const place = (x: number, y: number) => {
    if (ringRef.current) {
      ringRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    }
    if (dotRef.current) {
      dotRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    place(e.clientX - rect.left, e.clientY - rect.top);
    if (ringRef.current) ringRef.current.style.opacity = "1";
    if (dotRef.current) dotRef.current.style.opacity = "1";
  };

  // Rotate to `deg` along the shortest path, accumulating turns so the
  // arrow never spins 270° when 90° would do
  const pointTo = (deg: number) => {
    const current = angleRef.current;
    let delta = ((deg - current) % 360 + 540) % 360 - 180;
    angleRef.current = current + delta;
    if (arrowRef.current) {
      arrowRef.current.style.transform = `rotate(${angleRef.current}deg)`;
    }
  };

  const applyZone = (el: Element | null) => {
    if (!el) {
      setActive(false);
      return;
    }
    const raw = el.getAttribute("data-direction") || "right";
    const deg = raw in NAMED ? NAMED[raw] : parseFloat(raw) || 0;
    pointTo(deg);
    setActive(true);
  };

  const handleMouseOver = (e: React.MouseEvent) => {
    applyZone((e.target as Element).closest("[data-direction]"));
  };

  // Keyboard parity: focusing a zone points the arrow and parks it there
  const handleFocusCapture = (e: React.FocusEvent) => {
    const target = (e.target as Element).closest("[data-direction]");
    if (!target) return;
    applyZone(target);
    const rect = containerRef.current?.getBoundingClientRect();
    const r = target.getBoundingClientRect();
    if (rect) {
      place(
        r.left - rect.left + r.width / 2,
        r.top - rect.top + r.height / 2
      );
      if (ringRef.current) ringRef.current.style.opacity = "1";
    }
  };

  const hide = () => {
    setActive(false);
    if (ringRef.current) ringRef.current.style.opacity = "0";
    if (dotRef.current) dotRef.current.style.opacity = "0";
  };

  if (!fine) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden cursor-none [&_*]:cursor-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseOver={handleMouseOver}
      onMouseLeave={hide}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={hide}
    >
      {children}

      {/* Small dot — shown when no direction zone is active */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40 w-2.5 h-2.5 rounded-full bg-white mix-blend-difference"
        style={{
          opacity: 0,
          scale: active ? "0" : "1",
          transition: "opacity 0.2s ease, scale 0.2s ease",
        }}
      />

      {/* Direction ring with the rotating arrow */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40 w-16 h-16 rounded-full bg-gray-900 flex items-center justify-center shadow-xl"
        style={{
          opacity: 0,
          scale: active ? "1" : "0",
          transition: "opacity 0.2s ease, scale 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      >
        <div
          ref={arrowRef}
          className="flex items-center justify-center"
          style={{
            transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <svg
            className="w-6 h-6 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="4" y1="12" x2="19" y2="12" />
            <polyline points="13 6 19 12 13 18" />
          </svg>
        </div>
      </div>
    </div>
  );
}
