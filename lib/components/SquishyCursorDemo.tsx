"use client";

import { SquishyCursor } from "./SquishyCursor";

export default function SquishyCursorDemo() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Squishy Cursor
        </h2>
        <p className="text-gray-600">
          Press and hold — the cursor squashes flat. Let go and it wobbles back
          like jelly.
        </p>
      </div>

      <SquishyCursor
        size={44}
        color="#818cf8"
        className="min-h-[24rem] bg-gray-950 rounded-2xl flex flex-col items-center justify-center gap-5"
      >
        <p className="text-4xl md:text-5xl font-black text-gray-800 select-none">
          SQUISH ME
        </p>
        <p className="text-gray-600 text-sm select-none">
          hold to compress · release to watch it oscillate
        </p>

        <div className="flex gap-3 mt-2">
          <span className="px-4 py-2 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-semibold">
            squash 1.45 × 0.55
          </span>
          <span className="px-4 py-2 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-semibold">
            damped sine release
          </span>
        </div>
      </SquishyCursor>

      <p className="text-center text-sm text-gray-500 mt-6">
        The release is a real decaying wave — amplitude fades over ~0.9s 🫠
      </p>
    </div>
  );
}
