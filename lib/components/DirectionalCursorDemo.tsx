"use client";

import { DirectionalCursor } from "./DirectionalCursor";

export default function DirectionalCursorDemo() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Directional Cursor
        </h2>
        <p className="text-gray-600">
          The arrow turns to point wherever each zone navigates — and always
          takes the shortest way round
        </p>
      </div>

      <DirectionalCursor className="rounded-2xl overflow-hidden">
        {/* Slider halves: prev / next */}
        <div className="flex h-56">
          <div
            data-direction="left"
            tabIndex={0}
            className="flex-1 bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-start pl-8 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-900"
          >
            <span className="font-mono text-xs tracking-widest text-gray-500">
              PREVIOUS
            </span>
          </div>
          <div
            data-direction="right"
            tabIndex={0}
            className="flex-1 bg-gray-950 hover:bg-gray-900 transition-colors flex items-center justify-end pr-8 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
          >
            <span className="font-mono text-xs tracking-widest text-gray-400">
              NEXT
            </span>
          </div>
        </div>

        {/* Scroll down zone */}
        <div
          data-direction="down"
          tabIndex={0}
          className="h-36 bg-gradient-to-b from-indigo-500 to-indigo-700 flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
        >
          <span className="font-mono text-xs tracking-widest text-white/80">
            SCROLL DOWN
          </span>
        </div>

        {/* Back to top + an arbitrary angle */}
        <div className="flex h-36">
          <div
            data-direction="up"
            tabIndex={0}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 transition-colors flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
          >
            <span className="font-mono text-xs tracking-widest text-white/80">
              BACK TO TOP
            </span>
          </div>
          <div
            data-direction="-45"
            tabIndex={0}
            className="flex-1 bg-amber-500 hover:bg-amber-600 transition-colors flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
          >
            <span className="font-mono text-xs tracking-widest text-white/90">
              DIAGONAL (-45°)
            </span>
          </div>
        </div>

        {/* Neutral zone */}
        <div className="h-24 bg-white flex items-center justify-center">
          <span className="text-sm text-gray-400">
            no direction here — just a dot
          </span>
        </div>
      </DirectionalCursor>

      <p className="text-center text-sm text-gray-500 mt-6">
        Sweep between PREVIOUS and NEXT — the arrow flips the short way, never
        spinning all the way around ↻
      </p>
    </div>
  );
}
