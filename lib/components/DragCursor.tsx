"use client";

import { useEffect, useRef, useState } from "react";

export interface DragItem {
  title: string;
  gradient?: string; // Tailwind gradient classes
  image?: string; // optional image URL (overrides gradient)
}

interface DragCursorProps {
  items: DragItem[];
  label?: string; // text inside the cursor badge
  className?: string;
}

export function DragCursor({
  items,
  label = "DRAG",
  className = "",
}: DragCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0 });
  // Cursor badge only on precise-pointer devices; touch scrolls natively
  const [fine, setFine] = useState(false);

  useEffect(() => {
    setFine(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const moveCursor = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    const cursor = cursorRef.current;
    if (!rect || !cursor) return;
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const dragging = dragRef.current.active;
    cursor.style.opacity = "1";
    cursor.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${
      dragging ? 1.2 : 1
    }) rotate(${dragging ? -8 : 0}deg)`;
  };

  const hideCursor = () => {
    if (cursorRef.current) cursorRef.current.style.opacity = "0";
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return; // touch uses native swipe
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: track.scrollLeft,
    };
    track.setPointerCapture(e.pointerId);
    moveCursor(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    moveCursor(e.clientX, e.clientY);
    if (!dragRef.current.active) return;
    const track = trackRef.current;
    if (!track) return;
    track.scrollLeft =
      dragRef.current.startScroll - (e.clientX - dragRef.current.startX);
  };

  const endDrag = (e: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    trackRef.current?.releasePointerCapture(e.pointerId);
    moveCursor(e.clientX, e.clientY);
  };

  // Keyboard users scroll the gallery with arrow keys
  const handleKeyDown = (e: React.KeyboardEvent) => {
    const track = trackRef.current;
    if (!track) return;
    if (e.key === "ArrowRight") {
      track.scrollBy({ left: 240, behavior: "smooth" });
      e.preventDefault();
    } else if (e.key === "ArrowLeft") {
      track.scrollBy({ left: -240, behavior: "smooth" });
      e.preventDefault();
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative ${fine ? "cursor-none [&_*]:cursor-none" : ""} ${className}`}
      onMouseLeave={hideCursor}
    >
      <style>{`
        .drag-cursor-track::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Draggable track */}
      <div
        ref={trackRef}
        className="drag-cursor-track flex gap-5 overflow-x-auto select-none outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-900 rounded-2xl pb-2"
        style={{ scrollbarWidth: "none", touchAction: "pan-x" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="region"
        aria-label="Draggable gallery — drag with the mouse or use arrow keys to scroll"
      >
        {items.map((item, i) => (
          <div
            key={i}
            className={`relative flex-shrink-0 w-56 h-72 rounded-2xl overflow-hidden shadow-md flex items-end p-5 ${
              item.image
                ? "bg-gray-900"
                : `bg-gradient-to-br ${item.gradient ?? "from-gray-700 to-gray-900"}`
            }`}
          >
            {item.image && (
              <img
                src={item.image}
                alt=""
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover opacity-85"
              />
            )}
            <span className="absolute top-4 left-5 text-4xl font-black text-white/25">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="relative text-white font-bold">{item.title}</p>
          </div>
        ))}
      </div>

      {/* The contextual DRAG cursor badge */}
      {fine && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-40 w-16 h-16 rounded-full bg-gray-900/90 backdrop-blur-sm text-white flex items-center justify-center gap-1 opacity-0 shadow-xl"
          style={{
            transition:
              "transform 0.15s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease",
          }}
        >
          <span className="text-[10px]">‹</span>
          <span className="text-[10px] font-bold tracking-widest">{label}</span>
          <span className="text-[10px]">›</span>
        </div>
      )}
    </div>
  );
}
