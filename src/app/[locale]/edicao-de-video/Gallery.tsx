"use client";

import clips from "./clips.json";

export default function Gallery({ en }: { en: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
      {clips.map(({src, poster}, i) => (
        <figure key={src} className="min-w-0">
          <video
            className="aspect-[9/16] w-full rounded-tile bg-black object-contain ring-1 ring-white/15"
            controls playsInline preload="none" poster={poster} src={src}
            aria-label={(en ? "Edited by Edson Luis, video " : "Edição de Edson Luis, vídeo ") + (i+1)}
            onPlay={event => {
              const current = event.currentTarget;
              current.closest("section")?.querySelectorAll("video").forEach(player => {
                if (player !== current) player.pause();
              });
            }}
          />
          <figcaption className="mt-3 flex items-center gap-3 font-mono text-xs text-white/70">
            <span className="text-primary">0{i+1}</span>
            <span className="h-px grow bg-white/20" />
            <a href={src} target="_blank" rel="noreferrer" className="hover:text-primary">
              {en ? "Open video" : "Abrir vídeo"} ↗
            </a>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
