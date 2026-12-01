"use client";

import { createContext, useContext, useLayoutEffect, useSyncExternalStore, type ReactNode } from "react";

const STORAGE_KEY = "portfolio-reduce-motion";
const MEDIA = "(prefers-reduced-motion: reduce)";
type Preference = "pending" | "system-reduced" | "reduced" | "full";
const MotionContext = createContext<Preference>("pending");
let sessionChoice: boolean | undefined;
// Set the saved layout before the logo bands are painted, including on deep links.
const restorePreference = `try{if(localStorage.getItem("${STORAGE_KEY}")==="true")document.documentElement.setAttribute("data-reduce-motion","")}catch{}`;

function getPreference(): Preference {
  if (window.matchMedia(MEDIA).matches) return "system-reduced";
  if (sessionChoice !== undefined) return sessionChoice ? "reduced" : "full";
  try {
    return localStorage.getItem(STORAGE_KEY) === "true" ? "reduced" : "full";
  } catch {
    return "full";
  }
}

function subscribe(refresh: () => void) {
  const media = window.matchMedia(MEDIA);
  media.addEventListener("change", refresh);
  window.addEventListener("storage", refresh);
  window.addEventListener(STORAGE_KEY, refresh);
  return () => {
    media.removeEventListener("change", refresh);
    window.removeEventListener("storage", refresh);
    window.removeEventListener(STORAGE_KEY, refresh);
  };
}

function setReduced(enabled: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, String(enabled));
    sessionChoice = undefined;
  } catch {
    // The control still works for the current visit when storage is unavailable.
    sessionChoice = enabled;
  }
  window.dispatchEvent(new Event(STORAGE_KEY));
}

export function MotionPreference({ children }: { children: ReactNode }) {
  const preference = useSyncExternalStore(subscribe, getPreference, (): Preference => "pending");
  useLayoutEffect(() => {
    if (preference === "pending") return;
    document.documentElement.toggleAttribute("data-reduce-motion", preference === "reduced");
  }, [preference]);
  return (
    <MotionContext.Provider value={preference}>
      <script dangerouslySetInnerHTML={{ __html: restorePreference }} />
      {children}
    </MotionContext.Provider>
  );
}

export function useMotionAllowed() {
  return useContext(MotionContext) === "full";
}

export function MotionSetting() {
  const preference = useContext(MotionContext);
  return (
    <label className="motion-setting">
      <input type="checkbox" checked={preference === "reduced" || preference === "system-reduced"}
        disabled={preference === "system-reduced" || preference === "pending"}
        onChange={(event) => setReduced(event.target.checked)} />
      Reduce motion
      {preference === "system-reduced" && <small>System preference</small>}
    </label>
  );
}
