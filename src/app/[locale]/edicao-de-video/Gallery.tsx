"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import clips from "./clips.json";

const control = "grid size-11 place-items-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:bg-primary hover:text-ink";

function Clip({ index, en }: { index: number; en: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);
  const { src, poster } = clips[index];
  const label = (en ? "Video " : "Vídeo ") + (index + 1);

  useEffect(() => {
    const video = ref.current!;
    let visible = false;
    function sync() {
      if (visible && !document.hidden && !pausedByUser.current) {
        if (!video.hasAttribute("src")) video.src = src;
        video.play().catch(() => setPlaying(!video.paused));
      } else {
        video.pause();
        video.muted = true;
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.25;
      sync();
    }, { threshold: [0, 0.25] });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [src]);

  function togglePlay() {
    const video = ref.current!;
    pausedByUser.current = !video.paused;
    if (video.paused) {
      if (!video.hasAttribute("src")) video.src = src;
      video.play().catch(() => setPlaying(false));
    } else video.pause();
  }

  function toggleSound() {
    const video = ref.current!;
    video.muted = !video.muted;
    if (!video.muted && video.paused) togglePlay();
  }

  const audio = muted ? (en ? "Sound on" : "Ativar som") : (en ? "Mute" : "Silenciar");
  return (
    <figure aria-label={label} className="relative isolate aspect-[9/16] w-[min(74vw,53svh)] shrink-0 snap-center overflow-hidden rounded-[22px] bg-black ring-1 ring-white/15 md:w-full">
      <video
        ref={ref} autoPlay muted loop playsInline poster={poster}
        aria-label={label + " • Edson Luis"}
        className="absolute inset-0 size-full object-contain"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
        onVolumeChange={({ currentTarget }) => {
          setMuted(currentTarget.muted);
          if (!currentTarget.muted) {
            currentTarget.closest("section")?.querySelectorAll("video").forEach(other => {
              if (other !== currentTarget) other.muted = true;
            });
          }
        }}
        onTimeUpdate={({currentTarget: v}) => {
          const bar = v.parentElement?.querySelector("progress");
          if (bar && v.duration) bar.value = v.currentTime / v.duration;
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent via-25% to-transparent" />
      <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 font-mono text-xs text-white">0{index+1}</span>
      <button type="button" aria-label={audio + " • " + label} onClick={toggleSound}
        className="absolute right-3 top-3 flex min-h-11 items-center gap-2 rounded-full bg-black/65 px-3 text-xs font-medium text-white backdrop-blur-sm hover:bg-ink">
        {muted ? <VolumeX size={17}/> : <Volume2 size={17} className="text-primary"/>}{audio}
      </button>
      {failed ? <a className="absolute inset-x-0 bottom-6 text-center text-white underline" href={src}>{en ? "Open video" : "Abrir vídeo"} ↗</a> : (
        <>
          <button className="absolute inset-x-0 top-16 bottom-20 grid place-items-center" onClick={togglePlay}
            aria-label={(playing ? (en ? "Pause" : "Pausar") : (en ? "Play" : "Reproduzir")) + " • " + label}>
            {!playing && <span className="grid size-14 place-items-center rounded-full bg-white/90 text-ink"><Play fill="currentColor"/></span>}
          </button>
          <div className="absolute inset-x-3 bottom-5 flex items-center justify-between">
            <button className={control} onClick={togglePlay} aria-label={playing ? (en ? "Pause" : "Pausar") : (en ? "Play" : "Reproduzir")}>
              {playing ? <Pause size={17} fill="currentColor"/> : <Play size={17} fill="currentColor"/>}
            </button>
            <button className={control} aria-label={en ? "Fullscreen" : "Tela cheia"} onClick={() => {
              const v = ref.current! as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
              if (v.requestFullscreen) v.requestFullscreen().catch(() => v.webkitEnterFullscreen?.());
              else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
              else window.open(src, "_blank", "noopener");
            }}><Maximize2 size={17}/></button>
          </div>
          <progress value={0} aria-label={label} className="absolute inset-x-5 bottom-3 h-0.5 w-[calc(100%-2.5rem)] overflow-hidden rounded-full [&::-webkit-progress-bar]:bg-white/30 [&::-webkit-progress-value]:bg-primary [&::-moz-progress-bar]:bg-primary"/>
        </>
      )}
    </figure>
  );
}

export default function Gallery({en}: {en:boolean}) {
  return (
    <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 py-2 scrollbar-hide md:mx-auto md:grid md:max-w-[min(1200px,136svh)] md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0">
      {clips.map((clip, index) => <Clip key={clip.src} index={index} en={en}/>)}
    </div>
  );
}
