"use client";

import { useEffect, useId, useRef, useState, ReactNode } from "react";

interface BlobCursorProps {
  children: ReactNode; // mark elements with data-blob-target to make the blob conform
  color?: string;
  className?: string;
}

// Each blob trails with its own lag, so they stretch apart when you move
// fast and merge back into one mass when you slow down
const BLOBS = [
  { size: 46, lag: 0.22 },
  { size: 34, lag: 0.14 },
  { size: 24, lag: 0.09 },
];

export function BlobCursor({
  children,
  color = "#6366f1",
  className = "",
}: BlobCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const blobRefs = useRef<(HTMLDivElement | null)[]>([]);
  const targetRef = useRef({ x: 0, y: 0 });
  const posRefs = useRef(BLOBS.map(() => ({ x: 0, y: 0 })));
  const rafRef = useRef(0);
  const runningRef = useRef(false);
  const conformRef = useRef<{ w: number; h: number; r: number } | null>(null);
  const [enabled, setEnabled] = useState(false);
  // useId can contain ":" which breaks url(#...) — strip to safe chars
  const filterId = `goo-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    setEnabled(
      window.matchMedia("(pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const loop = () => {
    const target = targetRef.current;
    const conform = conformRef.current;

    BLOBS.forEach((blob, i) => {
      const el = blobRefs.current[i];
      if (!el) return;
      const pos = posRefs.current[i];
      pos.x += (target.x - pos.x) * blob.lag;
      pos.y += (target.y - pos.y) * blob.lag;

      if (conform && i === 0) {
        // Lead blob conforms to the hovered element's shape
        el.style.width = `${conform.w}px`;
        el.style.height = `${conform.h}px`;
        el.style.borderRadius = `${conform.r}px`;
      } else {
        el.style.width = `${blob.size}px`;
        el.style.height = `${blob.size}px`;
        el.style.borderRadius = "";
      }

      el.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
      // Trailing blobs hide while conforming so the shape stays clean
      el.style.opacity = conform && i > 0 ? "0" : "1";
    });

    rafRef.current = requestAnimationFrame(loop);
  };

  const start = (x: number, y: number) => {
    targetRef.current = { x, y };
    posRefs.current.forEach((p) => {
      p.x = x;
      p.y = y;
    });
    blobRefs.current.forEach((el) => el && (el.style.opacity = "1"));
    if (!runningRef.current) {
      runningRef.current = true;
      rafRef.current = requestAnimationFrame(loop);
    }
  };

  const local = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleMouseEnter = (e: React.MouseEvent) => {
    const { x, y } = local(e);
    start(x, y);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    targetRef.current = local(e);
  };

  // Hovering a marked element makes the lead blob morph into its shape
  const handleMouseOver = (e: React.MouseEvent) => {
    const target = (e.target as Element).closest("[data-blob-target]");
    if (!target) {
      conformRef.current = null;
      return;
    }
    const r = target.getBoundingClientRect();
    const radius = parseFloat(getComputedStyle(target).borderRadius) || 16;
    conformRef.current = { w: r.width, h: r.height, r: radius };
    // Snap the blob to the element's center
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      targetRef.current = {
        x: r.left - rect.left + r.width / 2,
        y: r.top - rect.top + r.height / 2,
      };
    }
  };

  const handleMouseLeave = () => {
    runningRef.current = false;
    cancelAnimationFrame(rafRef.current);
    conformRef.current = null;
    blobRefs.current.forEach((el) => el && (el.style.opacity = "0"));
  };

  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden cursor-none [&_*]:cursor-none ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseOver={handleMouseOver}
      onMouseLeave={handleMouseLeave}
    >
      <style>{`
        @keyframes blobMorph {
          0%, 100% { border-radius: 60% 40% 55% 45% / 45% 55% 40% 60%; }
          25% { border-radius: 45% 55% 40% 60% / 60% 40% 55% 45%; }
          50% { border-radius: 55% 45% 60% 40% / 40% 60% 45% 55%; }
          75% { border-radius: 40% 60% 45% 55% / 55% 45% 60% 40%; }
        }
        .blob-shape { animation: blobMorph 7s ease-in-out infinite; }
      `}</style>

      {/* Gooey filter: blur + alpha threshold fuses overlapping blobs
          into one organic metaball mass */}
      <svg className="absolute w-0 h-0" aria-hidden="true" focusable="false">
        <defs>
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 20 -9"
            />
          </filter>
        </defs>
      </svg>

      {children}

      {/* Blob layer — all blobs share one filter so they merge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40"
        style={{ filter: `url(#${filterId})` }}
      >
        {BLOBS.map((blob, i) => (
          <div
            key={i}
            ref={(el) => {
              blobRefs.current[i] = el;
            }}
            className="blob-shape absolute left-0 top-0 opacity-0"
            style={{
              width: blob.size,
              height: blob.size,
              backgroundColor: color,
              transition:
                "width 0.35s cubic-bezier(0.22, 1, 0.36, 1), height 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.35s ease, opacity 0.25s ease",
            }}
          />
        ))}
      </div>
    </div>
  );
}
