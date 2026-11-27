"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Project preview: a real screenshot inside a small browser-window frame, or —
 * when there's no screenshot yet — a branded cover built from the project name.
 */
const gradients: Record<string, string> = {
  medicine: "linear-gradient(135deg,#3498DB,#1B4F72)",
  recharge: "linear-gradient(135deg,#7C3AED,#3B1A78)",
  news: "linear-gradient(135deg,#0B8A4E,#064428)",
  pnl: "linear-gradient(135deg,#1F9D55,#0B3B22)",
};

export function ProjectThumb({
  seed,
  title,
  src,
  className,
  priority,
}: {
  seed: string;
  title?: string;
  src?: string;
  className?: string;
  priority?: boolean;
}) {
  const bg = gradients[seed] ?? "linear-gradient(135deg,#4F7CFF,#1E2A78)";

  return (
    <div
      className={cn("relative h-full w-full overflow-hidden", className)}
      style={{ background: bg }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(255,255,255,0.22),transparent_55%)]" />

      {src ? (
        // Screenshot in a browser frame, offset down-right so it reads as a "window".
        <div className="absolute left-[7%] right-[-4%] top-[10%] bottom-[-6%] overflow-hidden rounded-t-xl rounded-bl-xl border border-white/15 bg-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)]">
          <div className="flex h-5 items-center gap-1 border-b border-black/5 bg-neutral-100 px-2.5 sm:h-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57] sm:h-2 sm:w-2" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e] sm:h-2 sm:w-2" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#28c840] sm:h-2 sm:w-2" />
          </div>
          <div className="relative h-[calc(100%-1.25rem)] w-full sm:h-[calc(100%-1.5rem)]">
            <Image
              src={src}
              alt={title ? `${title} screenshot` : ""}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-left-top"
            />
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <p className="font-display text-2xl font-semibold tracking-tight text-white drop-shadow sm:text-3xl">
            {title}
          </p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
            Preview coming soon
          </p>
        </div>
      )}
    </div>
  );
}
