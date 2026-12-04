"use client";

import { ExpandingCircleCursor } from "./ExpandingCircleCursor";

export default function ExpandingCircleCursorDemo() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Expanding Circle Cursor
        </h2>
        <p className="text-gray-600">
          Move your mouse inside the area — the dot becomes a labeled circle
          over interactive elements
        </p>
      </div>

      <ExpandingCircleCursor className="min-h-[26rem] bg-gray-50 rounded-2xl p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
          {/* Project card → "View" */}
          <div
            data-cursor="View"
            className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col justify-end h-56 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-full h-24 bg-gradient-to-br from-orange-400 to-pink-500 rounded-xl mb-4" />
            <h3 className="font-bold text-gray-900">Project Card</h3>
            <p className="text-sm text-gray-500">Hover me — cursor says View</p>
          </div>

          {/* Gradient tile → "Explore" */}
          <div
            data-cursor="Explore"
            className="rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-400 p-6 flex flex-col justify-end h-56 shadow-sm"
          >
            <h3 className="font-bold text-white">Gallery Tile</h3>
            <p className="text-sm text-white/70">
              Hover me — cursor says Explore
            </p>
          </div>

          {/* Button zone → "Click" */}
          <div className="flex flex-col items-center justify-center gap-4 h-56">
            <button
              data-cursor="Click"
              className="px-8 py-4 bg-gray-900 text-white rounded-full font-semibold hover:bg-gray-700 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
            >
              Press Me
            </button>
            <p className="text-sm text-gray-500 text-center">
              Hover the button — cursor says Click.
              <br />
              Everywhere else it&apos;s just a dot.
            </p>
          </div>
        </div>
      </ExpandingCircleCursor>
    </div>
  );
}
