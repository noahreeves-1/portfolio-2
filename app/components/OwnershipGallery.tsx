"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useMotionAllowed } from "./MotionPreference";

export function OwnershipGallery({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const allowed = useMotionAllowed();

  useEffect(() => {
    const gallery = root.current;
    if (!gallery || !allowed || CSS.supports("animation-timeline", "view()")) return;
    const plates = Array.from(gallery.querySelectorAll<HTMLElement>(".specialty-image"));
    const visible = new Set<HTMLElement>();
    let frame = 0;

    function update() {
      frame = 0;
      const viewport = window.innerHeight;
      const positions = Array.from(visible, (plate) => {
        const bounds = plate.getBoundingClientRect();
        const img = plate.querySelector("img")!;
        const progress = Math.max(0, Math.min(1, (viewport - bounds.top) / (viewport + bounds.height)));
        return { img, offset: (progress - 1) * (img.offsetHeight - bounds.height) };
      });
      for (const { img, offset } of positions) img.style.transform = `translate3d(0,${offset}px,0)`;
    }
    function schedule() {
      if (visible.size && !frame) frame = requestAnimationFrame(update);
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const plate = entry.target as HTMLElement;
        if (entry.isIntersecting) visible.add(plate);
        else visible.delete(plate);
      }
      schedule();
    }, { rootMargin: "80px 0px" });
    gallery.setAttribute("data-scroll-fallback", "");
    for (const plate of plates) observer.observe(plate);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      gallery.removeAttribute("data-scroll-fallback");
      for (const plate of plates) plate.querySelector("img")?.style.removeProperty("transform");
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [allowed]);

  return <div ref={root} className="specialty-list">{children}</div>;
}
