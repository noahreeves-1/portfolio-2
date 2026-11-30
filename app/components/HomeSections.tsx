import Image from "next/image";
import Link from "next/link";
import {
  ALL_CLIENTS,
  APPROACH,
  CASES,
  CAL_URL,
  FAQ,
  HERO,
  PHILOSOPHY,
  PHILOSOPHY_QUESTION,
  PROCESS_NOTES,
  RESULTS,
  SITE,
  SPECIALTIES,
  CLIENT_STORIES,
  WHY_ME,
  WORK_COUNT,
  WRITING,
  WHY_INTRO,
  STARTUPS,
} from "../content";
import { BrandMark } from "./BrandMark";
import { ClientPerspectives } from "./ClientPerspectives";
import { SpecialtyIndex } from "./SpecialtyIndex";
import { ProofBoard } from "./ProofBoard";
import { ClientTimeline } from "./ClientTimeline";
import { Process } from "./Process";
import { ProjectArt, ProjectCard } from "./ProjectArt";
import { OwnershipGallery } from "./OwnershipGallery";

function Chapter({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <span className="chapter">
      <b>[{number}]</b> {children}
    </span>
  );
}

export function Approach() {
  return (
    <section className="section approach frame" id="approach" aria-labelledby="approach-title">
      <h2 id="approach-title" className="approach-lead">
        <span className="approach-label">[My approach]</span> {APPROACH.lead}{" "}
        <span className="muted">{APPROACH.detail}</span>
      </h2>
      <div className="approach-layout">
        <Link className="founder-card" href="/about" aria-label="Read about Noah Kim">
          <div className="founder-photo">
            <Image
              src="/assets/images/profile/noah-in-the-mountains.webp"
              width={1200}
              height={900}
              alt="Noah sitting on a rock, looking across a forested valley toward a granite peak"
              sizes="(max-width: 700px) min(82vw, 360px), min(30vw, 500px)"
            />
            <span aria-hidden="true">+</span>
          </div>
          <div className="founder-caption">
            <strong>{SITE.name}</strong>
            <small>{HERO.byline}</small>
          </div>
        </Link>
        <div className="approach-copy">
          <blockquote>
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            {APPROACH.quote}”
          </blockquote>
          <div className="copy-columns">
            {APPROACH.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Link className="text-link" href="/about">
            More about me <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function SelectedWork() {
  return (
    <section id="work" className="section frame selected-work">
      <div className="section-heading">
        <Chapter number="01">Projects</Chapter>
        <div>
          <h2>Case studies</h2>
          <Link href="/work" className="text-link">
            View all work [{WORK_COUNT}] <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <div className="project-grid">
        {CASES.map((study, index) => (
          <ProjectCard key={study.slug} study={study} index={index} />
        ))}
      </div>
    </section>
  );
}

export function WhyMe() {
  const muffin = CASES.find((study) => study.slug === "muffin")!;
  return (
    <section className="section frame why-section" id="why">
      <div className="section-heading">
        <Chapter number="02">Why work with me</Chapter>
        <div>
          <h2 className="statement-title">
            <span className="muted">{WHY_INTRO.opening}</span>
            <br />
            {WHY_INTRO.closing}
          </h2>
          <p className="section-intro">{WHY_INTRO.text}</p>
        </div>
      </div>
      <ProofBoard>
        <Link href="/work" className="proof-tile career-tile">
          <span className="tile-arrow" aria-hidden="true">
            ↗
          </span>
          <ClientTimeline />
          <div className="tile-copy">
            <strong>{ALL_CLIENTS.length}</strong>
            <p>Client teams I’ve built products with.</p>
          </div>
        </Link>
        <Link href="/work/conin" className="proof-tile product-tile">
          <span className="orbit-detail" aria-hidden="true">
            <i />
            <i />
            <i />
            <svg viewBox="0 0 24 24">
              <path d="M14 1 4 14h7l-1 9 10-14h-7z" fill="currentColor" />
            </svg>
          </span>
          <div className="tile-copy">
            <strong>24 hours</strong>
            <p>Conin’s citywide analysis. The original estimate was 31 days.</p>
          </div>
        </Link>
        <Link href="/work/knoxlabs" className="proof-tile data-tile">
          <span className="globe-detail" aria-hidden="true">
            <span className="globe-spin">
              {[0, 45, 90, 135].map((angle) => (
                <i key={angle} style={{ transform: `rotateY(${angle}deg)` }} />
              ))}
            </span>
            <span className="globe-latitudes">
              <i />
              <i />
              <i />
            </span>
          </span>
          <div className="tile-copy">
            <strong>$600K</strong>
            <p>Annual orders in the email workflow Knoxlabs replaced.</p>
          </div>
        </Link>
        <Link href="/work#my-products" className="proof-tile event-tile">
          <div className="proof-product" aria-hidden="true">
            <ProjectArt study={muffin} product />
            <span className="proof-product-brand"><BrandMark name="Muffin" /></span>
          </div>
          <div className="tile-copy">
            <strong>{STARTUPS.entries.length}</strong>
            <p>Products of my own. Muffin, Dx-Chart, and BonusMaxx.</p>
          </div>
        </Link>
      </ProofBoard>
      <div className="why-grid">
        <h3 className="why-promise">
          I scope the work.
          <br />
          <span>I ship it, too.</span>
        </h3>
        {WHY_ME.map((item, index) => (
          <article key={item.title}>
            <svg
              aria-hidden="true"
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {index === 0 ? (
                <>
                  <ellipse cx="10" cy="6" rx="7" ry="3" />
                  <path d="M3 6v9c0 1.7 3.1 3 7 3m7-12v4M3 11c0 1.7 3.1 3 7 3" />
                  <circle cx="16" cy="15" r="3.5" />
                  <path d="m18.5 17.5 3 3" />
                </>
              ) : (
                <>
                  <path d="M2 20h6v-5h5V9h6V4h3" />
                  <path d="M17 3h5v5" />
                </>
              )}
            </svg>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Specialties() {
  return (
    <section className="section frame" id="specialties">
      <div className="section-heading">
        <Chapter number="03">Specialties</Chapter>
        <div>
          <h2>Areas of ownership</h2>
          <p className="section-intro">
            From a prototype you can put in someone’s hands to the systems that keep it running.
          </p>
        </div>
      </div>
      <div className="specialty-layout">
        <div className="specialty-index">
          <SpecialtyIndex />
        </div>
        <OwnershipGallery>
          {SPECIALTIES.map((item, index) => (
            <article key={item.id} id={item.id}>
              <div className="specialty-image">
                <Image
                  src={`/assets/images/studio/${item.image}.webp`}
                  width={1536}
                  height={1024}
                  quality={90}
                  sizes="(max-width: 700px) 130vw, (max-width: 1200px) 65vw, 750px"
                  alt=""
                />
              </div>
              <div className="specialty-caption">
                <div>
                  <h3>
                    <span>[0{index + 1}]</span> {item.name}
                  </h3>
                  <p>{item.text}</p>
                  <Link className="text-link" href={item.href}>
                    {item.project} case study <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <div className="specialty-categories">
                  <h4>Capabilities</h4>
                  <ul>
                    {item.categories.map((category) => (
                      <li key={category}>{category}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </OwnershipGallery>
      </div>
    </section>
  );
}

export function HowIWork() {
  return (
    <section className="section frame" id="process">
      <div className="section-heading">
        <Chapter number="04">Process</Chapter>
        <div>
          <h2>How I work</h2>
          <p className="section-intro">
            From our first conversation to something you can put in a user’s hands.
          </p>
        </div>
      </div>
      <div className="process-layout">
        <aside className="process-notes" aria-label="What working together looks like">
          {PROCESS_NOTES.map((note, index) => (
            <div key={note.title}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                {index === 0 ? <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18m-13 5 2.5 2.5L16 13" /></> : <><rect x="2.5" y="4" width="19" height="14" rx="2" /><path d="m10 8 5 3-5 3zM8 21h8m-4-3v3" /></>}
              </svg>
              <h3>{note.title}</h3>
              <p>{note.text}</p>
            </div>
          ))}
        </aside>
        <Process />
      </div>
    </section>
  );
}

export function Philosophy() {
  return (
    <section id="philosophy" className="section philosophy frame">
      <Chapter number="05">Philosophy</Chapter>
      <div>
        <h2>My philosophy</h2>
        <p>{PHILOSOPHY}</p>
        <p>{PHILOSOPHY_QUESTION}</p>
        <span className="signature">Noah Kim</span>
      </div>
    </section>
  );
}

export function Impact() {
  const perspectives = CLIENT_STORIES.flatMap((entry) => {
    const result = RESULTS.find((item) => item.name === entry.project);
    return result ? [{ ...entry, result }] : [];
  });
  if (!perspectives.length) return null;
  return (
    <section className="section frame" id="testimonials">
      <div className="section-heading">
        <Chapter number="06">Client stories</Chapter>
        <h2>The people I’ve built with.</h2>
      </div>
      <ClientPerspectives items={perspectives} />
    </section>
  );
}

export function Questions() {
  return (
    <section className="section frame faq" id="faq">
      <div className="section-heading">
        <Chapter number="07">Questions</Chapter>
        <div>
          <h2>FAQ</h2>
          <p className="section-intro">A few things founders ask before we start.</p>
        </div>
      </div>
      <div className="faq-layout">
        <div className="faq-contact">
          <h3>Have a question?</h3>
          <p>Tell me what you’re working on.</p>
          <a className="text-link" href={CAL_URL}>
            Ask me on a call <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div>
          {FAQ.map((item) => (
            <details name="faq" key={item.q}>
              <summary>
                {item.q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Writing() {
  if (!WRITING.length) return null;
  return (
    <section className="section frame" id="writing">
      <h2>Writing.</h2>
      {WRITING.map((post) => (
        <a className="writing-link" key={post.href} href={post.href}>
          {post.title}
          <span>{post.date} ↗</span>
        </a>
      ))}
    </section>
  );
}
