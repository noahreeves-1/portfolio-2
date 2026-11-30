"use client";

import { type ReactNode } from "react";
import { useVisibleMotion } from "./useVisibleMotion";

export function ProofBoard({ children }: { children: ReactNode }) {
  const { ref, visible } = useVisibleMotion<HTMLDivElement>();
  return (
    <div className="proof-board" ref={ref} data-moving={visible}>
      {children}
    </div>
  );
}
