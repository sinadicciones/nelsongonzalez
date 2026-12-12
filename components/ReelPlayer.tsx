"use client";

import type { ProjectReel } from "@/content/projects";
import { track } from "@/lib/track";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

/** Video propio alojado en el sitio. No descarga nada hasta reproducir. */
export function ReelPlayer({ r, project }: { r: ProjectReel; project: string }) {
  return (
    <figure className="flex flex-col">
      <div className={`relative overflow-hidden border hairline bg-coal ${r.format === "vertical" ? "aspect-[9/16]" : "aspect-square"}`}>
        <video
          className="absolute inset-0 h-full w-full object-cover"
          controls
          playsInline
          preload="none"
          width={r.width}
          height={r.height}
          poster={`/projects/reels/${r.file}.webp`}
          onPlay={() => track("reel_play", { project, reel: r.file })}
          aria-label={r.title}
        >
          <source src={`/projects/reels/${r.file}.mp4`} type="video/mp4" />
        </video>
      </div>
      <figcaption className="mt-4">
        <p className="font-display text-xl">{r.title}</p>
        <p className="mt-2 text-sm leading-relaxed text-mute">{r.description}</p>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
          {r.format} · {fmt(r.duration)}{r.aiGenerated ? " · imágenes generadas con IA" : ""}
        </p>
      </figcaption>
    </figure>
  );
}
