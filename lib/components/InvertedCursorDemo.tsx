"use client";

import { InvertedCursor } from "./InvertedCursor";

export default function InvertedCursorDemo() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Inverted Cursor
        </h2>
        <p className="text-gray-600">
          Move your cursor around — the circle inverts every color beneath it.
          Click and hold to shrink the lens.
        </p>
      </div>

      <InvertedCursor className="rounded-2xl" size={110}>
        {/* White zone */}
        <div className="bg-white px-8 py-12 text-center">
          <p className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight">
            INVERT ME
          </p>
          <p className="text-gray-500 mt-2">
            Black text on white — flips to white on black inside the circle
          </p>
        </div>

        {/* Black zone */}
        <div className="bg-gray-950 px-8 py-12 text-center">
          <p className="text-5xl md:text-6xl font-black text-white tracking-tight">
            NOW DARK
          </p>
          <p className="text-gray-400 mt-2">
            White text on black — flips the other way
          </p>
        </div>

        {/* Color zone */}
        <div className="bg-gradient-to-r from-orange-500 via-pink-500 to-blue-600 px-8 py-12 text-center">
          <p className="text-4xl md:text-5xl font-black text-white tracking-tight">
            COLORS → COMPLEMENTS
          </p>
          <p className="text-white/80 mt-2">
            Orange turns blue, pink turns green, blue turns orange
          </p>
        </div>
      </InvertedCursor>
    </div>
  );
}
