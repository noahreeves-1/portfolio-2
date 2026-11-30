"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useVisibleMotion } from "./useVisibleMotion";

const MOBILE = "(max-width: 700px)";
const MEDIA = "/assets/images/studio/particle-current";

export function HeroMotion() {
  const { ref, visible } = useVisibleMotion<HTMLDivElement>();
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const saveData =
    typeof navigator !== "undefined" &&
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (!visible || paused || saveData || unavailable) {
      element.pause();
      return;
    }
    const mobile = window.matchMedia(MOBILE);
    function playSource() {
      if (!element) return;
      const src = `${MEDIA}${mobile.matches ? "-mobile" : ""}.mp4`;
      if (element.getAttribute("src") !== src) element.src = src;
      // An autoplay restriction leaves the poster and the manual play control available.
      void element.play().catch(() => setPlaying(false));
    }
    playSource();
    mobile.addEventListener("change", playSource);
    return () => mobile.removeEventListener("change", playSource);
  }, [visible, paused, saveData, unavailable]);

  function toggle() {
    const element = video.current;
    if (!element) return;
    if (element.paused) {
      setPaused(false);
      void element.play().catch(() => setPlaying(false));
    } else {
      element.pause();
      setPaused(true);
    }
  }

  return (
    <>
      <div ref={ref} className="hero-art" aria-hidden="true">
        <picture>
          <source media={MOBILE} srcSet={`${MEDIA}-mobile-poster.webp`} />
          <Image alt="" src={`${MEDIA}-poster.webp`} width={2560} height={1600} loading="eager" fetchPriority="high" unoptimized />
        </picture>
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          data-ready={ready && !unavailable}
          onLoadStart={() => setReady(false)}
          onLoadedData={() => setReady(true)}
          onError={() => setUnavailable(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </div>
      {visible && !saveData && !unavailable && (
        <button
          className="hero-motion-toggle"
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background motion" : "Play background motion"}
        >
          <span aria-hidden="true">{playing ? "Ⅱ" : "▷"}</span>
        </button>
      )}
    </>
  );
}
