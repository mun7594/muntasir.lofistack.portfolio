"use client";

import { useState } from "react";
import { Object3DCursor } from "./Object3DCursor";

const PRESETS = {
  indigo: { label: "Indigo Glass", color: "rgba(99, 102, 241, 0.35)" },
  amber: { label: "Amber Glass", color: "rgba(245, 158, 11, 0.35)" },
  frost: { label: "Frosted", color: "rgba(255, 255, 255, 0.22)" },
} as const;

type PresetKey = keyof typeof PRESETS;

export default function Object3DCursorDemo() {
  const [preset, setPreset] = useState<PresetKey>("indigo");

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          3D Object Cursor
        </h2>
        <p className="text-gray-600">
          A real CSS 3D glass cube follows your mouse — your movement makes it
          tumble on both axes
        </p>
      </div>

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

      <Object3DCursor
        key={preset}
        size={56}
        color={PRESETS[preset].color}
        className="min-h-[24rem] bg-gradient-to-br from-slate-800 via-slate-900 to-gray-950 rounded-2xl flex flex-col items-center justify-center gap-4"
      >
        <p className="text-4xl md:text-5xl font-black text-white/10 select-none">
          TUMBLE IT
        </p>
        <p className="text-gray-500 text-sm select-none">
          six faces · preserve-3d · 700px perspective
        </p>
      </Object3DCursor>

      <p className="text-center text-sm text-gray-500 mt-6">
        Move fast to spin it hard — friction slows the tumble, and it keeps a
        gentle idle rotation 🧊
      </p>
    </div>
  );
}
