"use client";

import { CrosshairCursor } from "./CrosshairCursor";

export default function CrosshairCursorDemo() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Crosshair Cursor
        </h2>
        <p className="text-gray-600">
          A photography-studio cursor: hairlines + live coordinates. Hover a
          photo and the camera locks focus on it.
        </p>
      </div>

      <CrosshairCursor className="min-h-[26rem] bg-gray-950 rounded-2xl p-10">
        <div className="flex flex-col items-center gap-8">
          <p className="font-mono text-xs text-gray-500 tracking-[0.3em]">
            STUDIO — SELECT A SUBJECT
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-2xl">
            <img
              src="/Demo/roof-before.jpg"
              alt="Roof before renovation"
              data-crosshair-target="BEFORE"
              tabIndex={0}
              className="w-full h-44 object-cover rounded-lg opacity-80 hover:opacity-100 focus-visible:opacity-100 transition-opacity outline-none"
            />
            <img
              src="/Demo/roof-after.jpg"
              alt="Roof after renovation"
              data-crosshair-target="AFTER"
              tabIndex={0}
              className="w-full h-44 object-cover rounded-lg opacity-80 hover:opacity-100 focus-visible:opacity-100 transition-opacity outline-none"
            />
            <div
              data-crosshair-target="STUDIO"
              tabIndex={0}
              className="w-full h-44 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 opacity-80 hover:opacity-100 focus-visible:opacity-100 transition-opacity outline-none flex items-center justify-center"
            >
              <span className="text-white/70 font-mono text-xs">GRADIENT</span>
            </div>
          </div>

          <p className="font-mono text-[10px] text-gray-600">
            lines use blend-difference · readable over any pixel
          </p>
        </div>
      </CrosshairCursor>

      <p className="text-center text-sm text-gray-500 mt-6">
        Tab through the photos — focus locks the brackets too ⌖
      </p>
    </div>
  );
}
