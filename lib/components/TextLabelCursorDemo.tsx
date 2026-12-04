"use client";

import { TextLabelCursor } from "./TextLabelCursor";

export default function TextLabelCursorDemo() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Text Label Cursor
        </h2>
        <p className="text-gray-600">
          The cursor pill changes its text, icon and color depending on what
          you hover
        </p>
      </div>

      <TextLabelCursor className="bg-gray-50 rounded-2xl p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* View Project */}
          <div
            data-label="View Project"
            tabIndex={0}
            className="relative h-48 rounded-2xl overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
          >
            <img
              src="/Demo/roof-after.jpg"
              alt="Roof renovation project"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-4 left-4 text-white font-bold drop-shadow-lg">
              Roof Renovation
            </span>
          </div>

          {/* Play */}
          <div
            data-label="Play Showreel"
            data-label-variant="play"
            tabIndex={0}
            className="h-48 rounded-2xl bg-gray-950 flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
          >
            <span className="text-gray-400 font-mono text-sm tracking-widest">
              SHOWREEL 2026
            </span>
          </div>

          {/* Open */}
          <div
            data-label="Open Live Site"
            data-label-variant="open"
            tabIndex={0}
            className="h-48 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
          >
            <span className="text-white font-bold">Live Deployment</span>
          </div>

          {/* Next / Prev pair */}
          <div className="h-48 rounded-2xl bg-white border border-gray-200 flex">
            <div
              data-label="Previous"
              data-label-variant="prev"
              tabIndex={0}
              className="flex-1 flex items-center justify-center text-gray-400 font-semibold rounded-l-2xl hover:bg-gray-50 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-900"
            >
              ‹
            </div>
            <div className="w-px bg-gray-200" />
            <div
              data-label="Next"
              data-label-variant="next"
              tabIndex={0}
              className="flex-1 flex items-center justify-center text-gray-400 font-semibold rounded-r-2xl hover:bg-gray-50 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-900"
            >
              ›
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-gray-400 mt-6">
          Plain areas show just a dot — labels only appear on real targets
        </p>
      </TextLabelCursor>

      <p className="text-center text-sm text-gray-500 mt-6">
        Tab through the tiles — the pill parks beside each focused element 🏷️
      </p>
    </div>
  );
}
