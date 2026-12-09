"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { profile, withBasePath } from "@/data/portfolio";

/**
 * Circular profile photo with an accent ring. Falls back to the "SA" monogram
 * if the image is missing, renamed, or fails to load (never a broken-image icon).
 */
export function ProfilePhoto({ className = "" }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  // Catches an image that already failed before React hydrated and attached onError.
  const checkLoaded = useCallback((img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-accent p-[3px] shadow-card ring-4 ring-teal/15 ${className}`}
    >
      <div className="relative size-full overflow-hidden rounded-full border-2 border-surface bg-subtle">
        {failed ? (
          <span
            role="img"
            aria-label={profile.name}
            className="flex size-full items-center justify-center bg-accent font-display text-2xl font-extrabold tracking-tight text-accent-fg"
          >
            {profile.initials}
          </span>
        ) : (
          <Image
            ref={checkLoaded}
            src={withBasePath(profile.photo)}
            alt={profile.name}
            fill
            sizes="112px"
            priority
            onError={() => setFailed(true)}
            className="origin-[62%_12%] scale-[1.9] object-cover object-[70%_20%]"
          />
        )}
      </div>
    </div>
  );
}
