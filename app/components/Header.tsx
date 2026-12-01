"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MotionSetting } from "./MotionPreference";
import { CAL_URL, INTRO, MENU, SITE, STUDIO_TIME, WORK_COUNT } from "../content";

const timeFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: STUDIO_TIME.timeZone,
  hour: "numeric",
  minute: "2-digit",
});

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    // A statically generated page can be served long after it was built.
    const refresh = () => setTime(timeFormat.format(new Date()));
    refresh();
    const timer = window.setInterval(refresh, 15000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <span className="header-clock">
      {STUDIO_TIME.location} <span>{time}</span>
    </span>
  );
}

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  return (
    <header className="site-header frame">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Link href="/" className="brand" aria-label="Noah Kim home">
        {SITE.site}
        <sup>©</sup>
      </Link>
      <LocalTime />
      <Link className="header-work" href="/work">
        My Work <span>[{WORK_COUNT}]</span>
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-label="Open navigation"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <span />
        <span />
        <span />
      </button>
      <dialog ref={dialog} className="menu-dialog" aria-label="Site navigation">
        <div className="menu-inside">
          <div className="menu-head">
            <Link className="brand" href="/" onClick={() => dialog.current?.close()}>
              {SITE.site}
              <sup>©</sup>
            </Link>
            <button
              type="button"
              className="menu-close"
              aria-label="Close navigation"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
          </div>
          <nav aria-label="Main navigation">
            {MENU.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => dialog.current?.close()}
              >
                {item.label}
                {item.href === "/work" && <small>[{WORK_COUNT}]</small>}
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>
          <MotionSetting />
          <a className="text-link" href={CAL_URL}>
            {INTRO.cta.label} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </dialog>
    </header>
  );
}
