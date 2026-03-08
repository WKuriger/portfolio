'use client';

import Image from 'next/image';
import { useState } from 'react';

/** Shown when avatar.jpg hasn't been added to /public yet, or fails to load */
function SilhouettePlaceholder() {
  return (
    <div className="w-full h-full flex items-center justify-end pb-0 bg-gradient-to-b from-zinc-700/30 to-zinc-800/60 dark:from-zinc-700/40 dark:to-zinc-900/80">
      <svg
        viewBox="0 0 200 220"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full"
        aria-hidden="true"
      >
        {/* Head */}
        <circle
          cx="100"
          cy="72"
          r="36"
          fill="url(#silhouette-grad)"
          opacity="0.75"
        />
        {/* Shoulders / body */}
        <path
          d="M12 220 C12 155 44 128 100 128 C156 128 188 155 188 220 Z"
          fill="url(#silhouette-grad)"
          opacity="0.75"
        />
        <defs>
          <linearGradient id="silhouette-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"  stopColor="#818cf8" />  {/* indigo-400 */}
            <stop offset="100%" stopColor="#a78bfa" /> {/* violet-400 */}
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

interface ProfilePhotoProps {
  src: string;
  alt: string;
}

/**
 * Circular profile photo with a gradient-border ring.
 * Falls back to a silhouette if the image file doesn't exist or fails to load.
 */
export function ProfilePhoto({ src, alt }: ProfilePhotoProps) {
  const [errored, setErrored] = useState(false);

  return (
    /* Outer gradient ring */
    <div className="relative mx-auto w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72">
      {/* Soft glow behind the ring */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-full bg-gradient-to-br from-indigo-500/25 via-purple-500/15 to-pink-500/20 blur-2xl"
      />

      {/* Gradient border ring: 3px thick, achieved via padding + inner clip */}
      <div className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-2xl shadow-indigo-500/20">
        {/* Inner circle, clips the photo or placeholder */}
        <div className="w-full h-full rounded-full overflow-hidden bg-zinc-200 dark:bg-zinc-800">
          {!errored ? (
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover object-top"
              priority
              onError={() => setErrored(true)}
            />
          ) : (
            <SilhouettePlaceholder />
          )}
        </div>
      </div>
    </div>
  );
}
