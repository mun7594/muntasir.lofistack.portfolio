"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface InvertedCursorProps {
  children: ReactNode;
  size?: number; // circle diameter in px
  className?: string;
}

export function InvertedCursor({
  children,
  size = 96,
  className = "",
}: InvertedCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const pressedRef = useRef(false);
  const posRef = useRef({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const apply = () => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    const { x, y } = posRef.current;
    const scale = pressedRef.current ? 0.75 : 1;
    cursor.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${scale})`;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    posRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (cursorRef.current) cursorRef.current.style.opacity = "1";
    apply();
  };

  const handleMouseLeave = () => {
    if (cursorRef.current) cursorRef.current.style.opacity = "0";
    pressedRef.current = false;
  };

  const handleMouseDown = () => {
    pressedRef.current = true;
    apply();
  };

  const handleMouseUp = () => {
    pressedRef.current = false;
    apply();
  };

  if (!enabled) {
    // Touch devices: plain content with the system cursor
    return <div className={className}>{children}</div>;
  }

  return (
    // isolate scopes the blend mode to this container only
    <div
      ref={containerRef}
      className={`relative isolate overflow-hidden cursor-none [&_*]:cursor-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {children}

      {/* The inverting circle: white + mix-blend-difference flips every
          color underneath (white→black, black→white, colors→complements) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40 rounded-full bg-white mix-blend-difference opacity-0"
        style={{
          width: size,
          height: size,
          transition:
            "transform 0.15s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease",
        }}
      />
    </div>
  );
}
