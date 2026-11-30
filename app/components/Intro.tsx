import Image from "next/image";
import Link from "next/link";
import { ALL_CLIENTS, CAL_URL, CLIENT_LOGOS, HERO_CLIENTS, HERO, INTRO, SITE, STARTUPS } from "../content";

import { HeroMotion } from "./HeroMotion";

export function Intro() {
  return (
    <section className="hero frame" aria-labelledby="hero-title">
      <HeroMotion />
      <h1 id="hero-title" aria-label={SITE.name} className="hero-name">
        <span>NOAH</span>
        <span>KIM</span>
      </h1>
      <div className="hero-credit">
        <span className="crosshair" aria-hidden="true">
          ©
        </span>{" "}
        {HERO.since}
      </div>
      <a className="portrait-card" href={CAL_URL} aria-label="Book a 15-minute call with Noah Kim">
        <div className="portrait-image">
          <Image
            preload
            src="/assets/images/profile/noah.webp"
            alt="Noah Kim"
            width={800}
            height={800}
            sizes="(max-width: 440px) 58vw, (max-width: 700px) 265px, (min-width: 1710px) 252px, 15vw"
          />
        </div>
        <span className="portrait-book">
          {INTRO.cta.label}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M7 2v6m10-6v6M3 11h18m-13 4h2m3 0h2" />
          </svg>
        </span>
        <span className="portrait-meta">
          <strong>{SITE.name}</strong>
          <small>
            {HERO.role}
            <br />
            {HERO.byline}
          </small>
        </span>
      </a>
      <p className="hero-statement">{HERO.statement.replace("AI-native", "AI‑native")}</p>
      <Link
        className="hero-counts"
        href="/work"
        aria-label={`Explore work for ${ALL_CLIENTS.length} clients and ${STARTUPS.entries.length} products of my own`}
      >
        <span className="proof-faces" aria-hidden="true">
          {HERO_CLIENTS.map(({ name, photo }) => (
            <span key={name} className={photo ? "client-photo" : undefined}>
              <Image src={photo ?? CLIENT_LOGOS[name]} width={36} height={36} sizes="36px" alt="" />
            </span>
          ))}
          <span className="proof-you">You?</span>
        </span>
        <span className="proof-copy">
          <strong>{ALL_CLIENTS.length} client teams</strong>
          <small>{STARTUPS.entries.length} products of my own</small>
        </span>
      </Link>
      <a className="hero-scroll" href="#approach" aria-label="Scroll to my approach">
        ↓
      </a>
    </section>
  );
}
