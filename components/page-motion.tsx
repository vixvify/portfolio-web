"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type MotionPreset =
  | "rise"
  | "hero"
  | "heading"
  | "slide-left"
  | "slide-right"
  | "card-left"
  | "card-right"
  | "timeline"
  | "stack"
  | "zoom";

const MOTION_PRESETS: Record<MotionPreset, Keyframe[]> = {
  rise: [
    { translate: "0 -40px", opacity: 0.22 },
    { translate: "0 0px", opacity: 1 },
    { translate: "0 40px", opacity: 0.22 },
  ],
  hero: [
    { translate: "0 -26px", scale: "0.96", opacity: 0.35 },
    { translate: "0 0px", scale: "1", opacity: 1 },
    { translate: "0 26px", scale: "0.98", opacity: 0.35 },
  ],
  heading: [
    { translate: "18px -10px", clipPath: "inset(0 0 0 14%)", opacity: 0.3 },
    { translate: "0 0px", clipPath: "inset(0 0 0 0%)", opacity: 1 },
    { translate: "-28px 12px", clipPath: "inset(0 22% 0 0%)", opacity: 0.25 },
  ],
  "slide-left": [
    { translate: "-18px -18px", opacity: 0.28 },
    { translate: "0 0px", opacity: 1 },
    { translate: "-36px 14px", opacity: 0.2 },
  ],
  "slide-right": [
    { translate: "18px -18px", scale: "0.98", opacity: 0.28 },
    { translate: "0 0px", scale: "1", opacity: 1 },
    { translate: "36px 16px", scale: "0.97", opacity: 0.2 },
  ],
  "card-left": [
    { translate: "-16px -28px", rotate: "1.2deg", scale: "0.97", opacity: 0.26 },
    { translate: "0 0px", rotate: "0deg", scale: "1", opacity: 1 },
    { translate: "-32px 34px", rotate: "-1.8deg", scale: "0.94", opacity: 0.2 },
  ],
  "card-right": [
    { translate: "16px -28px", rotate: "-1.2deg", scale: "0.97", opacity: 0.26 },
    { translate: "0 0px", rotate: "0deg", scale: "1", opacity: 1 },
    { translate: "32px 42px", rotate: "1.8deg", scale: "0.94", opacity: 0.2 },
  ],
  timeline: [
    { translate: "-14px -16px", clipPath: "inset(0 0 0 0%)", opacity: 0.3 },
    { translate: "0 0px", clipPath: "inset(0 0 0 0%)", opacity: 1 },
    { translate: "-34px 8px", clipPath: "inset(0 0 0 12%)", opacity: 0.22 },
  ],
  stack: [
    { translate: "14px -14px", scale: "0.98", opacity: 0.3 },
    { translate: "0 0px", scale: "1", opacity: 1 },
    { translate: "-24px 20px", scale: "0.95", opacity: 0.22 },
  ],
  zoom: [
    { translate: "0 -18px", scale: "0.95", opacity: 0.35 },
    { translate: "0 0px", scale: "1", opacity: 1 },
    { translate: "0 24px", scale: "0.91", opacity: 0.22 },
  ],
};

function getKeyframes(element: HTMLElement): Keyframe[] {
  const preset = element.dataset.scrollMotion as MotionPreset | undefined;
  return (preset && MOTION_PRESETS[preset]) || MOTION_PRESETS.rise;
}

// Layout offsets exclude our visual translation, so reversing scroll retraces the same path.
function documentTop(element: HTMLElement) {
  let top = element.offsetTop;
  for (let parent = element.offsetParent; parent instanceof HTMLElement; parent = parent.offsetParent) {
    top += parent.offsetTop + parent.clientTop;
  }
  return top;
}

function clampUnit(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function PageMotion() {
  const progress = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let elements = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-motion]"));
    const animations = new Map<HTMLElement, Animation>();

    const clearAnimations = () => {
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };

    const getAnimation = (element: HTMLElement) => {
      let animation = animations.get(element);
      if (!animation) {
        animation = element.animate(getKeyframes(element), {
          duration: 2000,
          easing: "linear",
          fill: "both",
        });
        animation.pause();
        animations.set(element, animation);
      }
      return animation;
    };

    const update = () => {
      frame = 0;

      const viewport = window.innerHeight;
      const distance = Math.max(0, document.documentElement.scrollHeight - viewport);
      const scroll = Math.min(distance, Math.max(0, window.scrollY));

      if (progress.current) {
        progress.current.style.transform = `scaleX(${distance ? scroll / distance : 0})`;
      }
      if (reduced.matches) {
        clearAnimations();
        return;
      }

      const revealEnd = viewport * 0.5;
      const revealStart = viewport * 0.68;
      const revealRange = Math.max(1, revealStart - revealEnd);
      // Read every box before updating animations to avoid forced layout between cards.
      const phases = elements.map((element) => {
        const top = documentTop(element) - scroll;
        const height = element.offsetHeight;
        // Follow the midpoint of typical cards, and the upper content of very tall ones.
        const anchor = top + Math.min(height / 2, viewport * 0.25);
        const entering = clampUnit(Math.min(distance - scroll, anchor - revealEnd) / revealRange);
        const exitRange = Math.max(1, Math.min(viewport * 0.26, height * 0.9));
        const leaving = clampUnit(Math.min(scroll, exitRange - top - height) / exitRange);
        return entering - leaving;
      });

      elements.forEach((element, index) => {
        const time = Number(((phases[index] + 1) * 1000).toFixed(2));
        if (!Number.isFinite(time)) return;
        const animation = getAnimation(element);
        if (animation.currentTime !== time) {
          animation.currentTime = time;
        }
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const catalog = document.querySelector(".archive-catalog");
    const catalogChanges = new MutationObserver(() => {
      elements = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-motion]"));
      const active = new Set(elements);
      animations.forEach((animation, element) => {
        if (!active.has(element)) {
          animation.cancel();
          animations.delete(element);
        }
      });
      schedule();
    });
    if (catalog) catalogChanges.observe(catalog, { childList: true, subtree: true });

    reduced.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);

    update();

    return () => {
      cancelAnimationFrame(frame);

      catalogChanges.disconnect();
      resize.disconnect();

      clearAnimations();
      reduced.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return <div ref={progress} className="reading-progress" aria-hidden="true" />;
}
