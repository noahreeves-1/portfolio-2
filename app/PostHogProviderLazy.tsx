"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// PostHog is loaded after the first render so it never blocks the page.
const PostHogAnalytics = dynamic(() => import("./providers").then((mod) => mod.PostHogAnalytics), {
  ssr: false,
  loading: () => null,
});

export function PostHogProviderLazy({ children }: { children: React.ReactNode }) {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN) return;
    const load = () => setShouldLoad(true);
    if (typeof window.requestIdleCallback === "function") {
      const idle = window.requestIdleCallback(load, { timeout: 1500 });
      return () => window.cancelIdleCallback(idle);
    }
    const timer = window.setTimeout(load, 150);
    return () => window.clearTimeout(timer);
  }, []);

  // Analytics mounts next to the page, never around it. Wrapping `children` in
  // the provider once it loaded changed the tree's shape, so React threw the
  // whole page away and rebuilt it a moment after every load.
  return (
    <>
      {children}
      {shouldLoad && <PostHogAnalytics />}
    </>
  );
}
