"use client";

import { useState } from "react";
import { Link as LinkIcon, Printer } from "lucide-react";

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 items-center gap-2 rounded-[3px] border border-gold bg-gold px-5 py-2.5 text-sm font-semibold text-obsidian transition-colors hover:border-sand hover:bg-sand"
    >
      <Printer aria-hidden="true" className="size-4" />
      {label}
    </button>
  );
}

export function CopyLinkButton({ label, copiedLabel }: { label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(window.location.href.split("#")[0]);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
          } catch {
            setCopied(false);
          }
        }}
        className="inline-flex min-h-11 items-center gap-2 rounded-[3px] border border-sand/45 px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:border-gold hover:text-gold"
      >
        <LinkIcon aria-hidden="true" className="size-4" />
        {copied ? copiedLabel : label}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </>
  );
}
