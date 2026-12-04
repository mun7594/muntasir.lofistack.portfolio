"use client";

import { BlobCursor } from "./BlobCursor";

export default function BlobCursorDemo() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Blob Cursor</h2>
        <p className="text-gray-600">
          A soft blob follows your mouse, morphing constantly. Move fast to
          stretch it apart — hover a card and it wraps around it.
        </p>
      </div>

      <BlobCursor className="min-h-[26rem] bg-gray-50 rounded-2xl p-10">
        <div className="flex flex-col items-center gap-10">
          <p className="text-3xl md:text-4xl font-black text-gray-200 select-none">
            MOVE ME AROUND
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full max-w-2xl">
            <div
              data-blob-target
              className="h-28 rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-gray-400 font-semibold shadow-sm"
            >
              Wrap me
            </div>
            <div
              data-blob-target
              className="h-28 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 font-semibold shadow-sm"
            >
              And me
            </div>
            <div
              data-blob-target
              className="h-28 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-400 font-semibold shadow-sm"
            >
              Me too
            </div>
          </div>

          <p className="text-sm text-gray-400 select-none">
            three metaballs fused by an SVG gooey filter 🫧
          </p>
        </div>
      </BlobCursor>

      <p className="text-center text-sm text-gray-500 mt-6">
        The blob matches each card&apos;s own border-radius — square, pill or
        rounded
      </p>
    </div>
  );
}
