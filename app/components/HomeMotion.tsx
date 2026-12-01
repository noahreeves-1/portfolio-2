"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useMotionAllowed } from "./MotionPreference";

export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const allowed = useMotionAllowed();

  useEffect(() => {
    const main = root.current;
    if (!main || !allowed) return;

    // Content starts fully readable. Animate only as it first comes up from below.
    const reveals = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (entry.boundingClientRect.top > window.innerHeight * 0.4) {
          entry.target.setAttribute("data-entered", "");
        }
        reveals.unobserve(entry.target);
      }
    });
    main.querySelectorAll("[data-reveal]").forEach((element) => reveals.observe(element));
    return () => reveals.disconnect();
  }, [allowed]);

  useEffect(() => {
    const hero = root.current?.querySelector<HTMLElement>(".hero");
    if (!hero || !allowed || CSS.supports("animation-timeline", "scroll()")) return;

    let frame = 0;
    function update() {
      frame = 0;
      if (!hero) return;
      const progress = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      hero.style.setProperty("--name-offset", `${-48 * progress}px`);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", schedule, { passive: true });
        update();
      } else {
        window.removeEventListener("scroll", schedule);
      }
    });
    visibility.observe(hero);
    return () => {
      visibility.disconnect();
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      hero.style.removeProperty("--name-offset");
    };
  }, [allowed]);

  return <main id="main" ref={root}>{children}</main>;
}
