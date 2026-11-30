"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CONSULTING_LOGOS } from "../content";
import { BrandMark } from "./BrandMark";
import { useVisibleMotion } from "./useVisibleMotion";

type Credit = { name: string; slug: string };

export function ClientBelt({ clients, id }: { clients: readonly Credit[]; id?: string }) {
  const [paused, setPaused] = useState(false);
  const { ref, visible } = useVisibleMotion<HTMLElement>();
  return (
    <section id={id} ref={ref} className="client-belt frame" aria-label="Client and consulting experience">
      {["Product clients", "Through Accenture"].map((label, row) => (
        <div className="belt-row" key={label}>
          <div className="belt-label">{label}</div>
          <div className="belt-window" data-paused={paused || !visible}>
            <div className="belt-track">
              {[false, true].map((copy) => (
                <ul key={String(copy)} className={copy ? "belt-group belt-copy" : "belt-group"} aria-label={label} aria-hidden={copy || undefined}>
                  {row === 0 ? clients.map(({ name, slug }) => (
                    <li key={name}>
                      <Link prefetch={false} href={`/work#${slug}`} tabIndex={copy ? -1 : undefined} aria-label={`View ${name}`}>
                        <BrandMark name={name} />
                      </Link>
                    </li>
                  )) : CONSULTING_LOGOS.map(({ name, src }) => (
                    <li key={name}><Image className="consulting-mark" src={src} alt={name} width={130} height={52} /></li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      ))}
      <button type="button" className="belt-control" aria-label={paused ? "Play logo bands" : "Pause logo bands"} onClick={() => setPaused(!paused)}>
        {paused ? "▷" : "Ⅱ"}
      </button>
    </section>
  );
}
