"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/**
 * Click-to-load Facebook player. Nothing is requested from Facebook until the
 * visitor chooses to load it (privacy + performance).
 */
export function FacebookPreview({
  embedUrl,
  label,
  notice,
  fallback,
  title,
}: {
  embedUrl: string;
  label: string;
  notice: string;
  fallback: string;
  title: string;
}) {
  const [loaded, setLoaded] = useState(false);
  if (loaded) {
    return (
      <div className="space-y-2">
        <div className="relative mx-auto aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-[3px] bg-obsidian">
          <iframe
            src={embedUrl}
            title={title}
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            allow="encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation"
          />
        </div>
        <p className="text-xs text-stone">{fallback}</p>
      </div>
    );
  }
  return (
    <div className="space-y-2 no-print">
      <button
        type="button"
        onClick={() => setLoaded(true)}
        className="inline-flex min-h-11 items-center gap-2 rounded-[3px] border border-sand/35 px-4 py-2 text-sm font-semibold text-ivory transition-colors hover:border-gold hover:text-gold"
      >
        <Play aria-hidden="true" className="size-4" />
        {label}
      </button>
      <p className="text-xs text-stone">{notice}</p>
    </div>
  );
}
