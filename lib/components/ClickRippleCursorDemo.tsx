"use client";

import { ClickRippleCursor } from "./ClickRippleCursor";

export default function ClickRippleCursorDemo() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Click Ripple Cursor
        </h2>
        <p className="text-gray-600">
          Click anywhere for a ripple — or <strong>hold and release</strong>{" "}
          for a much bigger wave
        </p>
      </div>

      <ClickRippleCursor
        color="#818cf8"
        className="min-h-[24rem] bg-gray-950 rounded-2xl flex flex-col items-center justify-center gap-6"
      >
        <p className="text-4xl md:text-5xl font-black text-gray-800 select-none">
          CLICK ME
        </p>
        <p className="text-gray-600 text-sm select-none">
          rapid clicks stack — every ripple has its own echo ring
        </p>

        <button
          tabIndex={0}
          className="px-7 py-3 bg-indigo-500 text-white font-semibold rounded-full hover:bg-indigo-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950 focus:ring-indigo-300"
        >
          Or Tab here and press Enter
        </button>
      </ClickRippleCursor>

      <p className="text-center text-sm text-gray-500 mt-6">
        Hold ~1s before releasing to charge the maximum wave 💥
      </p>
    </div>
  );
}
