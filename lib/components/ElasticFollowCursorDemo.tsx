"use client";

import { useState } from "react";
import { ElasticFollowCursor } from "./ElasticFollowCursor";

const PRESETS = {
  soft: {
    label: "Soft",
    stiffness: 0.08,
    damping: 0.82,
    color: "rgba(79, 70, 229, 0.85)",
  },
  bouncy: {
    label: "Bouncy",
    stiffness: 0.22,
    damping: 0.72,
    color: "rgba(236, 72, 153, 0.85)",
  },
  liquid: {
    label: "Liquid",
    stiffness: 0.05,
    damping: 0.9,
    color: "rgba(6, 182, 212, 0.85)",
  },
} as const;

type PresetKey = keyof typeof PRESETS;

export default function ElasticFollowCursorDemo() {
  const [preset, setPreset] = useState<PresetKey>("soft");
  const p = PRESETS[preset];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Elastic Follow Cursor
        </h2>
        <p className="text-gray-600">
          Move your mouse inside the area — the blob chases it with spring
          physics, stretching like liquid at speed
        </p>
      </div>

      {/* Physics presets (outside the tracking area) */}
      <div className="flex justify-center gap-3 mb-6">
        {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setPreset(key)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 ${
              preset === key
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {PRESETS[key].label}
          </button>
        ))}
      </div>

      <ElasticFollowCursor
        key={preset}
        stiffness={p.stiffness}
        damping={p.damping}
        color={p.color}
        className="min-h-[24rem] bg-gray-50 rounded-2xl flex flex-col items-center justify-center gap-4"
      >
        <p className="text-4xl md:text-5xl font-black text-gray-200 select-none">
          WIGGLE AROUND
        </p>
        <p className="text-gray-400 text-sm select-none">
          Make fast circles to see the blob stretch 💧
        </p>
      </ElasticFollowCursor>

      <p className="text-center text-xs text-gray-400 mt-4">
        Soft: gentle lag · Bouncy: springy overshoot · Liquid: slow fluid trail
      </p>
    </div>
  );
}
