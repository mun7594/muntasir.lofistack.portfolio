"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface Object3DCursorProps {
  children: ReactNode;
  size?: number; // cube edge length in px
  color?: string; // glass tint (rgba recommended)
  className?: string;
}

const FACES = [
  { t: (s: number) => `translateZ(${s / 2}px)` }, // front
  { t: (s: number) => `rotateY(180deg) translateZ(${s / 2}px)` }, // back
  { t: (s: number) => `rotateY(90deg) translateZ(${s / 2}px)` }, // right
  { t: (s: number) => `rotateY(-90deg) translateZ(${s / 2}px)` }, // left
  { t: (s: number) => `rotateX(90deg) translateZ(${s / 2}px)` }, // top
  { t: (s: number) => `rotateX(-90deg) translateZ(${s / 2}px)` }, // bottom
];

export function Object3DCursor({
  children,
  size = 52,
  color = "rgba(99, 102, 241, 0.35)",
  className = "",
}: Object3DCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const posRef = useRef({ x: 0, y: 0 });
  const rotRef = useRef({ x: -18, y: 24 });
  const spinRef = useRef({ x: 0, y: 0 });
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

  const loop = () => {
    const wrap = wrapRef.current;
    const cube = cubeRef.current;
    if (!wrap || !cube) return;

    const pos = posRef.current;
    const target = targetRef.current;

    // Follow with lag; the leftover distance IS the velocity that spins it
    const dx = target.x - pos.x;
    const dy = target.y - pos.y;
    pos.x += dx * 0.16;
    pos.y += dy * 0.16;

    // Horizontal motion tumbles around Y, vertical around X
    const spin = spinRef.current;
    spin.y += dx * 0.09;
    spin.x -= dy * 0.09;
    spin.x *= 0.92; // friction
    spin.y *= 0.92;

    const rot = rotRef.current;
    rot.x += spin.x + 0.12; // + slow idle tumble
    rot.y += spin.y + 0.2;

    wrap.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
    cube.style.transform = `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`;

    rafRef.current = requestAnimationFrame(loop);
  };

  const local = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleMouseEnter = (e: React.MouseEvent) => {
    const { x, y } = local(e);
    targetRef.current = { x, y };
    posRef.current = { x, y }; // teleport so it never flies in from a corner
    if (wrapRef.current) wrapRef.current.style.opacity = "1";
    if (!runningRef.current) {
      runningRef.current = true;
      rafRef.current = requestAnimationFrame(loop);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    targetRef.current = local(e);
  };

  const handleMouseLeave = () => {
    runningRef.current = false;
    cancelAnimationFrame(rafRef.current);
    if (wrapRef.current) wrapRef.current.style.opacity = "0";
  };

  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden cursor-none [&_*]:cursor-none ${className}`}
      style={{ perspective: 700 }}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}

      <div
        ref={wrapRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-40 opacity-0"
        style={{
          width: size,
          height: size,
          transition: "opacity 0.25s ease",
          transformStyle: "preserve-3d",
        }}
      >
        <div
          ref={cubeRef}
          className="relative w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {FACES.map((face, i) => (
            <div
              key={i}
              className="absolute inset-0 border border-white/50 rounded-sm backdrop-blur-[2px]"
              style={{
                background: color,
                transform: face.t(size),
                boxShadow: "inset 0 0 18px rgba(255,255,255,0.35)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
