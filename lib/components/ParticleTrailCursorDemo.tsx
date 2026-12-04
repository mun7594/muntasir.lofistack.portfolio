"use client";

import { ParticleTrailCursor } from "./ParticleTrailCursor";

export default function ParticleTrailCursorDemo() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Particle Trail Cursor
        </h2>
        <p className="text-gray-600">
          Move your cursor to paint a fading particle trail — click anywhere
          for a burst 💥
        </p>
      </div>

      <ParticleTrailCursor className="min-h-[26rem] bg-gray-950 rounded-2xl flex flex-col items-center justify-center gap-4">
        <p className="text-4xl md:text-5xl font-black text-gray-800 select-none">
          MOVE &amp; CLICK
        </p>
        <p className="text-gray-600 text-sm select-none">
          sparks float up and fade as you go ✨
        </p>
      </ParticleTrailCursor>

      <p className="text-center text-sm text-gray-500 mt-6">
        Canvas-powered — hundreds of particles at 60fps, and the render loop
        sleeps when the last spark fades
      </p>
    </div>
  );
}
