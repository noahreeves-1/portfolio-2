"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ClientPerspective } from "../content";
import { useVisibleMotion } from "./useVisibleMotion";

type Perspective = ClientPerspective & {
  result: { value: string; label: string; href: string };
};

export function ClientPerspectives({ items }: { items: readonly Perspective[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { ref, visible } = useVisibleMotion<HTMLDivElement>();
  const current = items[index];
  if (!current) return null;
  const running = visible && !paused && items.length > 1;

  function move(direction: number) {
    setIndex((previous) => (previous + direction + items.length) % items.length);
  }

  function advanceWhenPlaying() {
    if (running) move(1);
  }

  return (
    <div
      ref={ref}
      className="perspectives"
      role="region"
      aria-label="Client stories"
      aria-roledescription="carousel"
      data-running={running}
    >
      <div className="perspective-subject">
        <Image className="perspective-portrait" src={current.photo} alt="" width={800} height={800} sizes="(max-width: 700px) 84px, (max-width: 1750px) 21vw, 400px" />
        <div className="perspective-credit">
          <strong>{current.person}</strong>
          <span>{current.project}</span>
        </div>
      </div>
      <div className="quote-reader">
        <div className="perspective-stories" aria-live={running ? "off" : "polite"} aria-atomic="true">
          {items.map((item, i) => (
            <div className="perspective-story" key={item.project} aria-hidden={i !== index}>
              <h3 className="perspective-title">{item.headline}</h3>
              <p className="perspective-feedback">{item.story}</p>
            </div>
          ))}
        </div>
        <div className="quote-controls">
          {items.length > 1 && <>
            <button type="button" aria-label="Previous client story" onClick={() => move(-1)}>←</button>
            <button type="button" aria-label="Next client story" onClick={() => move(1)}>→</button>
            <button
              type="button"
              className="rotation-control"
              aria-label={paused ? "Play client stories" : "Pause client stories"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? "▷" : "Ⅱ"}
            </button>
          </>}
          <Link className="text-link" href={current.result.href}>
            {current.project} case study <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <div className="quote-metrics" role="group" aria-label="Choose a project outcome">
        {items.map(({ project, result }, i) => (
          <button
            type="button"
            key={project}
            aria-label={`Show ${project} story and result`}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            <span className="metric-track" aria-hidden="true">
              {i === index && <span className="metric-fill" onAnimationEnd={advanceWhenPlaying} />}
            </span>
            <strong>{result.value}</strong>
            <small>{project} · {result.label}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
