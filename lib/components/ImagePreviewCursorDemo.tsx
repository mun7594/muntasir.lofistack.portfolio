"use client";

import { ImagePreviewCursor } from "./ImagePreviewCursor";

export default function ImagePreviewCursorDemo() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Image Preview Cursor
        </h2>
        <p className="text-gray-600">
          Hover a project title — a floating preview follows your cursor and
          swaps between rows (Tab works too)
        </p>
      </div>

      <ImagePreviewCursor
        items={[
          {
            title: "Roof Renovation",
            subtitle: "Exterior · 2026",
            image: "/Demo/roof-before.jpg",
          },
          {
            title: "Roofing Finish",
            subtitle: "Exterior · 2026",
            image: "/Demo/roof-after.jpg",
          },
          {
            title: "Sunset Branding",
            subtitle: "Identity · 2026",
            gradient: "from-orange-400 to-pink-600",
          },
          {
            title: "Ocean App UI",
            subtitle: "Product · 2026",
            gradient: "from-blue-600 to-cyan-400",
          },
          {
            title: "Aurora Campaign",
            subtitle: "Web · 2026",
            gradient: "from-purple-600 to-emerald-400",
          },
        ]}
      />

      <p className="text-center text-sm text-gray-500 mt-6">
        The preview tilts into the direction you move 🖼️
      </p>
    </div>
  );
}
