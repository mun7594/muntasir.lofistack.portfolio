"use client";

import { DragCursor } from "./DragCursor";

export default function DragCursorDemo() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Drag Cursor</h2>
        <p className="text-gray-600">
          Hover the gallery — your cursor becomes a ‹ DRAG › badge. Grab and
          pull to scroll (or use arrow keys).
        </p>
      </div>

      <DragCursor
        items={[
          {
            title: "Roof — Before",
            image: "/Demo/roof-before.jpg",
          },
          {
            title: "Roof — After",
            image: "/Demo/roof-after.jpg",
          },
          {
            title: "Sunset Shot",
            gradient: "from-orange-400 to-pink-600",
          },
          {
            title: "Deep Ocean",
            gradient: "from-blue-600 to-cyan-400",
          },
          {
            title: "Aurora Night",
            gradient: "from-purple-600 to-emerald-400",
          },
          {
            title: "Golden Hour",
            gradient: "from-amber-400 to-red-500",
          },
          {
            title: "Midnight",
            gradient: "from-gray-800 to-gray-950",
          },
        ]}
      />

      <p className="text-center text-sm text-gray-500 mt-6">
        The badge scales up and tilts while you&apos;re actively dragging 🤏
      </p>
    </div>
  );
}
