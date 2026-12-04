"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

type LabelVariant = "default" | "play" | "open" | "next" | "prev";

interface TextLabelCursorProps {
  children: ReactNode; // mark elements with data-label="Text" and optional data-label-variant
  className?: string;
}

// Each variant gets its own color and icon, so the cursor communicates
// the KIND of action, not just the words
const VARIANTS: Record<LabelVariant, { bg: string; icon: string }> = {
  default: { bg: "bg-gray-900", icon: "→" },
  play: { bg: "bg-red-600", icon: "▶" },
  open: { bg: "bg-emerald-600", icon: "↗" },
  next: { bg: "bg-indigo-600", icon: "›" },
  prev: { bg: "bg-indigo-600", icon: "‹" },
};

export function TextLabelCursor({
  children,
  className = "",
}: TextLabelCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const lastXRef = useRef(0);
  const [label, setLabel] = useState<string | null>(null);
  const [variant, setVariant] = useState<LabelVariant>("default");
  const [fine, setFine] = useState(false);

  useEffect(() => {
    setFine(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    const pill = pillRef.current;
    if (!rect || !pill) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Tilt into the direction of travel for a little life
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    const tilt = Math.max(-8, Math.min(8, dx * 0.5));

    pill.style.transform = `translate(${x}px, ${y}px) translate(16px, 16px) rotate(${tilt}deg)`;

    if (dotRef.current) {
      dotRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      dotRef.current.style.opacity = "1";
    }
  };

  // Event delegation — any descendant can declare its own label
  const handleMouseOver = (e: React.MouseEvent) => {
    const target = (e.target as Element).closest("[data-label]");
    if (target) {
      setLabel(target.getAttribute("data-label"));
      setVariant(
        (target.getAttribute("data-label-variant") as LabelVariant) || "default"
      );
    } else {
      setLabel(null);
    }
  };

  // Keyboard parity: focusing a labelled element shows its label too
  const handleFocusCapture = (e: React.FocusEvent) => {
    const target = (e.target as Element).closest("[data-label]");
    if (!target) return;
    setLabel(target.getAttribute("data-label"));
    setVariant(
      (target.getAttribute("data-label-variant") as LabelVariant) || "default"
    );

    // Park the pill next to the focused element for keyboard users
    const rect = containerRef.current?.getBoundingClientRect();
    const r = target.getBoundingClientRect();
    const pill = pillRef.current;
    if (rect && pill) {
      pill.style.transform = `translate(${r.right - rect.left - 40}px, ${
        r.bottom - rect.top - 44
      }px) rotate(0deg)`;
    }
  };

  if (!fine) {
    return <div className={className}>{children}</div>;
  }

  const v = VARIANTS[variant];

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden cursor-none [&_*]:cursor-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseOver={handleMouseOver}
      onMouseLeave={() => {
        setLabel(null);
        if (dotRef.current) dotRef.current.style.opacity = "0";
      }}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={() => setLabel(null)}
    >
      <style>{`
        @keyframes labelSlideUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {children}

      {/* Dot marking the true pointer position */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40 w-2.5 h-2.5 rounded-full bg-white mix-blend-difference opacity-0"
        style={{ transition: "opacity 0.2s ease" }}
      />

      {/* The contextual pill */}
      <div
        ref={pillRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40"
        style={{
          transition: "transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-white shadow-xl whitespace-nowrap origin-top-left ${v.bg}`}
          style={{
            opacity: label ? 1 : 0,
            scale: label ? "1" : "0.6",
            transition: "opacity 0.18s ease, scale 0.18s ease, background-color 0.25s ease",
          }}
        >
          <span key={`${variant}-icon`} className="text-xs leading-none">
            {v.icon}
          </span>
          {/* key forces the slide-up animation to replay on every label change */}
          <span
            key={label ?? "empty"}
            className="text-xs font-bold tracking-wide leading-none"
            style={{ animation: "labelSlideUp 0.22s ease" }}
          >
            {label ?? ""}
          </span>
        </div>
      </div>
    </div>
  );
}
