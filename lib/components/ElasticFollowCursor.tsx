"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface ElasticFollowCursorProps {
  children: ReactNode;
  size?: number; // blob diameter in px
  color?: string; // any CSS color for the blob
  stiffness?: number; // spring pull toward the mouse (0–1)
  damping?: number; // velocity retention per frame (0–1)
  className?: string;
}

export function ElasticFollowCursor({
  children,
  size = 36,
  color = "rgba(79, 70, 229, 0.85)", // indigo
  stiffness = 0.12,
  damping = 0.8,
  className = "",
}: ElasticFollowCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const posRef = useRef({ x: 0, y: 0 });
  const velRef = useRef({ x: 0, y: 0 });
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

  // Spring physics: the blob is pulled toward the mouse, overshoots,
  // and settles — velocity-based squash & stretch gives the liquid feel
  const loop = () => {
    const blob = blobRef.current;
    if (!blob) return;

    const pos = posRef.current;
    const vel = velRef.current;
    const target = targetRef.current;

    vel.x += (target.x - pos.x) * stiffness;
    vel.y += (target.y - pos.y) * stiffness;
    vel.x *= damping;
    vel.y *= damping;
    pos.x += vel.x;
    pos.y += vel.y;

    const speed = Math.hypot(vel.x, vel.y);
    const stretch = Math.min(speed * 0.014, 0.55);
    const angle = (Math.atan2(vel.y, vel.x) * 180) / Math.PI;

    blob.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%) rotate(${angle}deg) scale(${1 + stretch}, ${1 - stretch * 0.6})`;

    rafRef.current = requestAnimationFrame(loop);
  };

  const start = (x: number, y: number) => {
    targetRef.current = { x, y };
    posRef.current = { x, y }; // teleport so it never flies in from a corner
    velRef.current = { x: 0, y: 0 };
    if (blobRef.current) blobRef.current.style.opacity = "1";
    if (dotRef.current) dotRef.current.style.opacity = "1";
    if (!runningRef.current) {
      runningRef.current = true;
      rafRef.current = requestAnimationFrame(loop);
    }
  };

  const localPos = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleMouseEnter = (e: React.MouseEvent) => {
    const { x, y } = localPos(e);
    start(x, y);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const { x, y } = localPos(e);
    targetRef.current = { x, y };
    if (dotRef.current) {
      dotRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    }
  };

  const handleMouseLeave = () => {
    runningRef.current = false;
    cancelAnimationFrame(rafRef.current);
    if (blobRef.current) blobRef.current.style.opacity = "0";
    if (dotRef.current) dotRef.current.style.opacity = "0";
  };

  if (!enabled) {
    // Touch devices / reduced motion: plain content, system cursor
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden cursor-none [&_*]:cursor-none ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}

      {/* The elastic blob — chases the dot with spring physics */}
      <div
        ref={blobRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40 rounded-full opacity-0"
        style={{
          width: size,
          height: size,
          backgroundColor: color,
          transition: "opacity 0.2s ease",
        }}
      />

      {/* The instant dot at the real mouse position */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40 w-1.5 h-1.5 rounded-full bg-gray-900 opacity-0"
        style={{ transition: "opacity 0.2s ease" }}
      />
    </div>
  );
}
