"use client";

import { useEffect, useRef } from "react";

// Motion only affects children, so their transforms never change this measurement.
function scrollPhase(element: HTMLElement, viewport: number) {
  const { top, height } = element.getBoundingClientRect();
  const center = top + Math.min(height / 2, viewport * 0.35);
  return (viewport * 0.78 - center) / (viewport * 0.36);
}

export function PageMotion() {
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let elements = document.querySelectorAll<HTMLElement>("[data-scroll-motion]");
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".site-header a[href^='#']"));
    const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
    let current: HTMLAnchorElement | undefined;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const distance = document.documentElement.scrollHeight - viewport;
      const amount = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      const phases = reduced.matches ? [] : Array.from(elements, (element) => scrollPhase(element, viewport));
      const marker = amount === 1 ? viewport : viewport * .32;
      const active = links.find((_, index) => {
        const bounds = sections[index]?.getBoundingClientRect();
        return bounds && bounds.top <= marker && bounds.bottom >= marker;
      });

      if (active !== current) {
        current?.removeAttribute("aria-current");
        active?.setAttribute("aria-current", "location");
        current = active;
      }
      if (progress.current) progress.current.style.transform = `scaleX(${amount})`;
      phases.forEach((phase, index) => {
        const element = elements[index];
        // Hysteresis prevents small scroll reversals from restarting a sweep.
        if (element.matches(".work-print, .projects-archive-card")) {
          if (phase >= 0.35 && phase <= 1.15) element.classList.add("in-view");
          if (phase <= 0 || phase >= 2.2) element.classList.remove("in-view");
        }
        const value = Math.max(0, Math.min(1, phase)).toFixed(3);
        if (element.style.getPropertyValue("--travel") !== value) {
          element.style.setProperty("--travel", value);
        }
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const catalog = document.querySelector(".archive-catalog");
    const catalogChanges = new MutationObserver(() => {
      elements = document.querySelectorAll<HTMLElement>("[data-scroll-motion]");
      schedule();
    });
    if (catalog) catalogChanges.observe(catalog, { childList: true, subtree: true });

    reduced.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      catalogChanges.disconnect();
      resize.disconnect();
      current?.removeAttribute("aria-current");
      elements.forEach((element) => {
        element.classList.remove("in-view");
        element.style.removeProperty("--travel");
      });
      reduced.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <div ref={progress} className="reading-progress" aria-hidden="true" />;
}
