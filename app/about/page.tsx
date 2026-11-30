import type { Metadata } from "next";
import Image from "next/image";
import { Flexes } from "../components/Flexes";
import { GitHubActivity } from "../components/GitHubActivity";
import { Travel } from "../components/Travel";
import { EntryRow } from "../components/lib/EntryRow";
import { TechSprite } from "../components/lib/StackChips";
import { APPROACH, BEFORE, INTRO, SITE } from "../content";

export const metadata: Metadata = {
  title: "About",
  description: "How I went from marketing and data consulting to building products with founders.",
};

export default function About() {
  return (
    <main id="main" className="frame inner-page about-page">
      <TechSprite />
      <div className="page-heading">
        <p className="eyebrow">About {SITE.name}</p>
        <h1>{INTRO.headline}</h1>
      </div>
      <div className="bio-grid">
        <figure className="about-photo">
          <Image
            src="/assets/images/profile/noah.webp"
            width={800}
            height={800}
            sizes="(max-width: 700px) 88vw, 30vw"
            alt="Noah Kim"
          />
          <figcaption>
            {SITE.name}
            <span>
              {INTRO.title.map((part) =>
                part.href ? (
                  <a key={part.href} href={part.href}>
                    {part.text}
                  </a>
                ) : (
                  part.text
                ),
              )}
            </span>
          </figcaption>
        </figure>
        <div className="bio-prose">
          {INTRO.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <a href={INTRO.cta.href} className="text-link">
            {INTRO.cta.label} ↗
          </a>
        </div>
      </div>
      <section className="about-block">
        <h2>{BEFORE.title}.</h2>
        <div>
          {BEFORE.entries.map((entry) => (
            <EntryRow key={entry.name} entry={entry} />
          ))}
        </div>
      </section>
      <div className="about-block">
        <figure className="event-card">
          <Image
            src="/assets/images/profile/muffin-at-la-tech-week.webp"
            width={1280}
            height={720}
            sizes="(max-width: 700px) 94vw, 40vw"
            alt="The Muffin team booth at LA Tech Week"
          />
          <figcaption>
            {APPROACH.caption}
            <small>{APPROACH.location}</small>
          </figcaption>
        </figure>
        <Flexes />
      </div>
      <div className="about-activity">
        <Travel />
        <GitHubActivity />
      </div>
    </main>
  );
}
