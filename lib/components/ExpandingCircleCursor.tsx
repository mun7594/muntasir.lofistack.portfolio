"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface ExpandingCircleCursorProps {
  children: ReactNode; // elements with data-cursor="Label" trigger expansion
  className?: string;
}

export function ExpandingCircleCursor({
  children,
  className = "",
}: ExpandingCircleCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const expandedRef = useRef(false);
  const [label, setLabel] = useState("");
  // Only enable on devices with a precise pointer (mouse/trackpad)
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const apply = () => {
    const dot = dotRef.current;
    const circle = circleRef.current;
    if (!dot || !circle) return;
    const { x, y } = posRef.current;
    const scale = expandedRef.current ? 1 : 0.25;

    dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    dot.style.opacity = expandedRef.current ? "0" : "1";
    circle.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${scale})`;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    posRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };

    const dot = dotRef.current;
    const circle = circleRef.current;
    if (dot) dot.style.opacity = expandedRef.current ? "0" : "1";
    if (circle) circle.style.opacity = "1";
    apply();
  };

  // Event delegation: expand over any element carrying data-cursor
  const handleMouseOver = (e: React.MouseEvent) => {
    const target = (e.target as Element).closest("[data-cursor]");
    const circle = circleRef.current;
    if (target) {
      expandedRef.current = true;
      setLabel(target.getAttribute("data-cursor") || "");
      if (circle) {
        circle.style.backgroundColor = "rgba(17, 24, 39, 0.92)";
        circle.style.borderColor = "transparent";
      }
    } else {
      expandedRef.current = false;
      setLabel("");
      if (circle) {
        circle.style.backgroundColor = "transparent";
        circle.style.borderColor = "rgba(17, 24, 39, 0.35)";
      }
    }
    apply();
  };

  const handleMouseLeave = () => {
    expandedRef.current = false;
    setLabel("");
    if (dotRef.current) dotRef.current.style.opacity = "0";
    if (circleRef.current) circleRef.current.style.opacity = "0";
  };

  if (!enabled) {
    // Touch devices: no custom cursor, children behave normally
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden cursor-none [&_*]:cursor-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseOver={handleMouseOver}
      onMouseLeave={handleMouseLeave}
    >
      {children}

      {/* The instant dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40 w-3 h-3 rounded-full bg-gray-900 opacity-0"
        style={{ transition: "transform 0.05s linear, opacity 0.2s ease" }}
      />

      {/* The trailing circle that expands with a label */}
      <div
        ref={circleRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40 w-24 h-24 rounded-full border-2 flex items-center justify-center opacity-0"
        style={{
          borderColor: "rgba(17, 24, 39, 0.35)",
          transition:
            "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, background-color 0.25s ease, border-color 0.25s ease",
        }}
      >
        <span
          className="text-white text-xs font-semibold tracking-wide transition-opacity duration-200"
          style={{ opacity: label ? 1 : 0 }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
