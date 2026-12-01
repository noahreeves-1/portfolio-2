"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionAllowed } from "./MotionPreference";

// Change state at visibility boundaries, never on individual scroll frames.
export function useVisibleMotion<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  const allowed = useMotionAllowed();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let inView = false;
    const refresh = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      refresh();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return { ref, visible: allowed && visible };
}
