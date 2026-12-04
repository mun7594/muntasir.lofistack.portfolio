"use client";

import { FlashlightCursor } from "./FlashlightCursor";

export default function FlashlightCursorDemo() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Flashlight Cursor
        </h2>
        <p className="text-gray-600">
          Sweep the beam across the dark scene — unlike a hard mask, the
          flashlight has soft falloff and a warm flickering core
        </p>
      </div>

      <FlashlightCursor className="rounded-2xl min-h-[28rem]" beamRadius={180}>
        <div className="relative min-h-[28rem] p-10 flex flex-col items-center justify-center gap-8 text-center">
          {/* Scattered scenery */}
          <span className="absolute top-8 left-10 text-2xl">⭐</span>
          <span className="absolute top-16 right-16 text-xl">🌙</span>
          <span className="absolute bottom-20 left-20 text-xl">🦉</span>
          <span className="absolute bottom-24 right-12 text-2xl">🌲</span>
          <span className="absolute top-1/3 left-1/4 text-lg">✨</span>

          <h3 className="text-4xl md:text-5xl font-black text-gray-100 tracking-tight">
            NIGHT EXPLORER
          </h3>
          <p className="text-gray-300 max-w-md">
            Everything here lives in the gloom — shadows stay faintly visible
            at the beam&apos;s edge, and the warm core flickers like a real
            torch.
          </p>

          <div className="flex gap-3 flex-wrap justify-center">
            <span className="px-4 py-2 bg-amber-400/15 border border-amber-400/30 text-amber-200 rounded-full text-sm font-semibold">
              Soft falloff
            </span>
            <span className="px-4 py-2 bg-amber-400/15 border border-amber-400/30 text-amber-200 rounded-full text-sm font-semibold">
              Warm flicker
            </span>
            <span className="px-4 py-2 bg-amber-400/15 border border-amber-400/30 text-amber-200 rounded-full text-sm font-semibold">
              Arrow-key beam
            </span>
          </div>
        </div>
      </FlashlightCursor>

      <p className="text-center text-sm text-gray-500 mt-6">
        Keyboard: Tab to focus · arrow keys steer the beam · Esc = lights out
      </p>
    </div>
  );
}
