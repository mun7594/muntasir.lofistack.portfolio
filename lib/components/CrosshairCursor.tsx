"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface CrosshairCursorProps {
  children: ReactNode; // mark focusable subjects with data-crosshair-target="LABEL"
  className?: string;
}

interface FocusFrame {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

export function CrosshairCursor({
  children,
  className = "",
}: CrosshairCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hLineRef = useRef<HTMLDivElement>(null);
  const vLineRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState<FocusFrame | null>(null);
  const [inside, setInside] = useState(false);
  const [fine, setFine] = useState(false);

  useEffect(() => {
    setFine(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (vLineRef.current)
      vLineRef.current.style.transform = `translateX(${x}px)`;
    if (hLineRef.current)
      hLineRef.current.style.transform = `translateY(${y}px)`;
    if (ringRef.current)
      ringRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    if (readoutRef.current) {
      readoutRef.current.style.transform = `translate(${x + 14}px, ${y + 14}px)`;
      readoutRef.current.textContent = `X ${Math.round(x)} · Y ${Math.round(y)}`;
    }
  };

  const frameFor = (el: Element): FocusFrame | null => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const r = el.getBoundingClientRect();
    return {
      x: r.left - rect.left,
      y: r.top - rect.top,
      w: r.width,
      h: r.height,
      label: el.getAttribute("data-crosshair-target") || "FOCUS",
    };
  };

  // Lock focus brackets onto any element marked data-crosshair-target
  const handleMouseOver = (e: React.MouseEvent) => {
    const target = (e.target as Element).closest("[data-crosshair-target]");
    setFrame(target ? frameFor(target) : null);
  };

  // Keyboard parity: focusing a subject locks the brackets too
  const handleFocusCapture = (e: React.FocusEvent) => {
    const target = (e.target as Element).closest("[data-crosshair-target]");
    if (target) setFrame(frameFor(target));
  };

  if (!fine) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden cursor-none [&_*]:cursor-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setInside(true)}
      onMouseLeave={() => {
        setInside(false);
        setFrame(null);
      }}
      onMouseOver={handleMouseOver}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={() => setFrame(null)}
    >
      {children}

      {/* Crosshair lines — blend-difference stays visible on any background */}
      <div
        ref={hLineRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 w-full h-px bg-white mix-blend-difference z-30 transition-opacity duration-200"
        style={{ opacity: inside ? 0.9 : 0 }}
      />
      <div
        ref={vLineRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-full w-px bg-white mix-blend-difference z-30 transition-opacity duration-200"
        style={{ opacity: inside ? 0.9 : 0 }}
      />

      {/* Center ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 rounded-full border bg-transparent z-30 transition-all duration-200 ${
          frame ? "w-5 h-5 border-red-500" : "w-3 h-3 border-white mix-blend-difference"
        }`}
        style={{ opacity: inside ? 1 : 0 }}
      />

      {/* Coordinate readout */}
      <div
        ref={readoutRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 font-mono text-[10px] text-white mix-blend-difference z-30 transition-opacity duration-200 whitespace-nowrap"
        style={{ opacity: inside ? 0.9 : 0 }}
      />

      {/* Camera-style focus brackets around the hovered subject */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-30"
        style={{
          left: frame?.x ?? 0,
          top: frame?.y ?? 0,
          width: frame?.w ?? 0,
          height: frame?.h ?? 0,
          opacity: frame ? 1 : 0,
          transition:
            "left 0.25s cubic-bezier(0.22, 1, 0.36, 1), top 0.25s cubic-bezier(0.22, 1, 0.36, 1), width 0.25s cubic-bezier(0.22, 1, 0.36, 1), height 0.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease",
        }}
      >
        <span className="absolute -top-px -left-px w-5 h-5 border-t-2 border-l-2 border-red-500" />
        <span className="absolute -top-px -right-px w-5 h-5 border-t-2 border-r-2 border-red-500" />
        <span className="absolute -bottom-px -left-px w-5 h-5 border-b-2 border-l-2 border-red-500" />
        <span className="absolute -bottom-px -right-px w-5 h-5 border-b-2 border-r-2 border-red-500" />
        <span className="absolute -top-6 left-0 font-mono text-[10px] font-bold text-red-500 tracking-widest">
          ● {frame?.label}
        </span>
      </div>
    </div>
  );
}
