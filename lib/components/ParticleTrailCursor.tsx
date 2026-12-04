"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface ParticleTrailCursorProps {
  children: ReactNode;
  colors?: string[]; // particle color palette
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export function ParticleTrailCursor({
  children,
  colors = ["#6366f1", "#ec4899", "#06b6d4", "#f59e0b"],
  className = "",
}: ParticleTrailCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef(0);
  const runningRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const [reduceMotion, setReduceMotion] = useState(false);

  // Keep the canvas sized to the container (and crisp on retina screens)
  useEffect(() => {
    setReduceMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = container.clientWidth * dpr;
      canvas.height = container.clientHeight * dpr;
      canvas.getContext("2d")?.scale(dpr, dpr);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const tick = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

    const particles = particlesRef.current;
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.vy -= 0.015; // gentle upward float
      p.life--;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      const t = p.life / p.maxLife;
      ctx.globalAlpha = t;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * t, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // The loop stops itself when the last particle dies — zero idle cost
    if (particles.length > 0) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      runningRef.current = false;
    }
  };

  const ensureLoop = () => {
    if (!runningRef.current) {
      runningRef.current = true;
      rafRef.current = requestAnimationFrame(tick);
    }
  };

  const spawn = (x: number, y: number, count: number, speed: number) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = 0.4 + Math.random() * speed;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        life: 30 + Math.random() * 25,
        maxLife: 55,
        size: 2 + Math.random() * 3.5,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    ensureLoop();
  };

  // pointermove covers mouse, touch and pen in one handler
  const handlePointerMove = (e: React.PointerEvent) => {
    if (reduceMotion) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Skip spawning when barely moving — keeps the trail motion-based
    const dist = Math.hypot(x - lastPosRef.current.x, y - lastPosRef.current.y);
    lastPosRef.current = { x, y };
    if (dist < 2) return;

    spawn(x, y, 2, 1.4);
  };

  const handleClick = (e: React.MouseEvent) => {
    if (reduceMotion) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    // Burst explosion on click
    spawn(e.clientX - rect.left, e.clientY - rect.top, 26, 4.5);
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      onPointerMove={handlePointerMove}
      onClick={handleClick}
    >
      {children}

      {/* Particle layer */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none z-30"
      />
    </div>
  );
}
