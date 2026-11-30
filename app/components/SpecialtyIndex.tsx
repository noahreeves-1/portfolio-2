"use client";

import { useEffect, useState } from "react";
import { SPECIALTIES } from "../content";

export function SpecialtyIndex() {
  const [active, setActive] = useState<string>(SPECIALTIES[0].id);
  useEffect(() => {
    const cards = SPECIALTIES.map(({ id }) => document.getElementById(id));
    let observer: IntersectionObserver;
    function observe() {
      observer?.disconnect();
      // Keep the active item aligned with the pinned index at every viewport width.
      observer = new IntersectionObserver(
        (entries) => {
          const current = entries.find((entry) => entry.isIntersecting);
          if (current) setActive(current.target.id);
        },
        { rootMargin: `-84px 0px -${Math.max(0, window.innerHeight - 150)}px 0px` },
      );
      cards.forEach((card) => {
        if (card) observer.observe(card);
      });
    }
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, []);

  return (
    <nav aria-label="Areas of ownership">
      {SPECIALTIES.map(({ id, name, summary }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
          <span className="specialty-nav-title">
            <i aria-hidden="true">↗</i>
            {name}
          </span>
          {active === id && <small>{summary}</small>}
        </a>
      ))}
    </nav>
  );
}
