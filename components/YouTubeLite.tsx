"use client";

import { useState } from "react";
import type { ProjectVideo } from "@/content/projects";
import { track } from "@/lib/track";

/**
 * Video de YouTube con carga diferida: muestra una miniatura local y solo
 * conecta con YouTube (dominio sin cookies) cuando la persona hace clic.
 */
export function YouTubeLite({ v, project }: { v: ProjectVideo; project: string }) {
  const [on, setOn] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden border hairline bg-coal">
        {on ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
            title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setOn(true);
              track("video_play", { project, video_id: v.id });
            }}
            className="group absolute inset-0 block h-full w-full"
            aria-label={`Reproducir video: ${v.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/projects/videos/${v.id}.webp`} alt="" loading="lazy" className="h-full w-full object-cover opacity-70 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3">
        <p className="text-sm text-paper/85">{v.title}</p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
          YouTube · {v.channel} ·{" "}
          <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener" className="underline-offset-4 hover:text-lime hover:underline">ver en YouTube ↗</a>
        </p>
      </figcaption>
    </figure>
  );
}
