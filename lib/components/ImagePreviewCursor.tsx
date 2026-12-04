"use client";

import { useEffect, useRef, useState } from "react";

export interface PreviewItem {
  title: string;
  subtitle?: string;
  image?: string; // preview photo
  gradient?: string; // Tailwind gradient fallback when no image
}

interface ImagePreviewCursorProps {
  items: PreviewItem[];
  className?: string;
}

export function ImagePreviewCursor({
  items,
  className = "",
}: ImagePreviewCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const lastXRef = useRef(0);
  const [active, setActive] = useState<number | null>(null);
  const [fine, setFine] = useState(false);

  useEffect(() => {
    setFine(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const placePreview = (x: number, y: number, tilt: number) => {
    const preview = previewRef.current;
    if (!preview) return;
    preview.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${tilt}deg)`;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!fine) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Tilt into the direction of horizontal movement
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    const tilt = Math.max(-10, Math.min(10, dx * 0.6));

    placePreview(x, y, tilt);
  };

  // Keyboard parity: focusing a row pins the preview beside that row
  const handleRowFocus = (e: React.FocusEvent<HTMLDivElement>, i: number) => {
    setActive(i);
    const container = containerRef.current;
    if (!container) return;
    const rowRect = e.currentTarget.getBoundingClientRect();
    const rect = container.getBoundingClientRect();
    placePreview(
      rect.width - 130,
      rowRect.top - rect.top + rowRect.height / 2,
      0
    );
  };

  const current = active !== null ? items[active] : null;

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setActive(null)}
    >
      <style>{`
        @keyframes previewSwapIn {
          from { opacity: 0.3; transform: scale(1.12); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>

      {/* Project list */}
      <div role="list">
        {items.map((item, i) => (
          <div
            key={i}
            role="listitem"
            tabIndex={0}
            onMouseEnter={() => setActive(i)}
            onFocus={(e) => handleRowFocus(e, i)}
            onBlur={() => setActive(null)}
            className={`group flex items-center justify-between gap-4 py-6 px-4 border-b border-gray-200 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-900 rounded-sm transition-colors ${
              active === i ? "bg-gray-50" : ""
            }`}
          >
            <div className="flex items-baseline gap-4 min-w-0">
              <span className="font-mono text-xs text-gray-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3
                  className={`text-xl md:text-2xl font-bold transition-all duration-300 ${
                    active === i
                      ? "text-gray-900 translate-x-2"
                      : "text-gray-700"
                  }`}
                >
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="text-sm text-gray-400">{item.subtitle}</p>
                )}
              </div>
            </div>
            <span
              className={`text-2xl transition-all duration-300 ${
                active === i
                  ? "opacity-100 translate-x-0 text-gray-900"
                  : "opacity-0 -translate-x-3"
              }`}
              aria-hidden="true"
            >
              →
            </span>
          </div>
        ))}
      </div>

      {/* Floating image preview */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40 w-52 h-36 rounded-xl overflow-hidden shadow-2xl ring-1 ring-black/10"
        style={{
          opacity: current && fine ? 1 : current ? 1 : 0,
          scale: current ? "1" : "0.8",
          transition:
            "transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease, scale 0.25s ease",
        }}
      >
        {current &&
          (current.image ? (
            <img
              key={active}
              src={current.image}
              alt=""
              className="w-full h-full object-cover"
              style={{ animation: "previewSwapIn 0.3s ease" }}
            />
          ) : (
            <div
              key={active}
              className={`w-full h-full bg-gradient-to-br ${current.gradient ?? "from-gray-700 to-gray-900"}`}
              style={{ animation: "previewSwapIn 0.3s ease" }}
            />
          ))}
      </div>
    </div>
  );
}
