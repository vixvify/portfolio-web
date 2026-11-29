"use client";

import { useEffect, useRef, useState } from "react";

type PreviewVideoProps = {
  name: string;
  src: string;
  poster: string;
  captions?: string;
};

export function PreviewVideo({
  name,
  src,
  poster,
  captions,
}: PreviewVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const manuallyPaused = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || !("IntersectionObserver" in window)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.5) {
          video.pause();
        } else if (!reducedMotion.matches && !manuallyPaused.current) {
          void video.play().catch(() => {});
        }
      },
      { threshold: 0.5 },
    );

    const pauseForReducedMotion = () => {
      if (reducedMotion.matches) video.pause();
    };

    observer.observe(video);
    reducedMotion.addEventListener("change", pauseForReducedMotion);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", pauseForReducedMotion);
      video.pause();
    };
  }, [src]);

  function togglePlayback() {
    const video = ref.current;
    if (!video) return;

    manuallyPaused.current = !video.paused;
    if (manuallyPaused.current) {
      video.pause();
    } else {
      void video.play().catch(() => {});
    }
  }

  return (
    <button
      type="button"
      aria-label={`${isPlaying ? "Pause" : "Play"} ${name} demo`}
      className="block size-full focus-visible:outline-offset-[-4px]"
      onClick={togglePlayback}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        className="block size-full bg-[var(--bg)] object-contain"
        preload="none"
        muted
        playsInline
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        {captions && (
          <track kind="captions" src={captions} srcLang="en" label="English" default />
        )}
        Video playback is unavailable in this browser.
      </video>
    </button>
  );
}
