"use client";

import { useEffect, useRef } from "react";
import { drawScene, type Scene } from "./pixel-scenes";

export function PixelScene({ scene, pets = 0 }: { scene: Scene; pets?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const petTime = useRef(-Infinity);

  useEffect(() => {
    if (pets > 0) petTime.current = performance.now();
  }, [pets]);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let previous = 0;
    let elapsed = 0;

    const animate = (now: number) => {
      frame = requestAnimationFrame(animate);
      // Low frame rate is intentional for the pixel sprites.
      if (now - previous < 1000 / 24) return;
      elapsed += Math.min(now - previous, 100) / 1000;
      previous = now;
      drawScene(context, scene, elapsed, (now - petTime.current) / 1000);
    };

    const syncPlayback = () => {
      cancelAnimationFrame(frame);
      if (reduced.matches) {
        context.clearRect(0, 0, canvas.width, canvas.height);
      } else if (visible && !document.hidden) {
        previous = performance.now();
        frame = requestAnimationFrame(animate);
      }
    };

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    const size = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const scale = scene === "studio" ? width / 624 : Math.max(2, width / 600);
      if (!width || !height) return;
      canvas.width = Math.round(width / scale);
      canvas.height = Math.round(height / scale);
    });
    size.observe(canvas);
    visibility.observe(canvas);
    reduced.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      size.disconnect();
      reduced.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [scene]);

  return <canvas ref={ref} className={`pixel-scene scene-${scene}`} aria-hidden="true" />;
}
