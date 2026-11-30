import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectArt } from "../../components/ProjectArt";
import { ALL_CLIENTS, CASES, CONIN_FLOW, DX_FLOW, SOCIAL_IMAGE, STARTUPS } from "../../content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => CASES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = CASES.find((item) => item.slug === slug);
  return study
    ? {
        title: study.name,
        description: study.lead,
        openGraph: { title: study.name + " | Noah Kim", description: study.lead, images: [SOCIAL_IMAGE] },
      }
    : {};
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const index = CASES.findIndex((item) => item.slug === slug);
  const study = CASES[index];
  if (!study) notFound();
  const project = [...ALL_CLIENTS, ...STARTUPS.entries].find((item) => item.name === study.name);
  if (!project) notFound();
  const next = CASES[(index + 1) % CASES.length];
  return (
    <main id="main" className="frame inner-page case-page">
      <div className="page-heading">
        <Link className="text-link" href="/work">
          ← All work
        </Link>
        <h1>{study.name}</h1>
        <p className="page-lead">{study.lead}</p>
      </div>
      <div className="case-layout">
        <aside className="case-aside">
          <dl>
            <dt>Role</dt>
            <dd>{study.role}</dd>
            <dt>Period</dt>
            <dd>{project.when}</dd>
            <dt>Field</dt>
            <dd>{study.category}</dd>
            <dt>Stack</dt>
            <dd>{project.stack?.join(" / ")}</dd>
          </dl>
          {project.url && (
            <a className="text-link" href={project.url}>
              Visit product <span aria-hidden="true">↗</span>
            </a>
          )}
        </aside>
        <div className="case-story">
          <figure className="case-figure">
            <ProjectArt study={study} large product />
            <figcaption>{study.caption}</figcaption>
          </figure>
          <section>
            <h2>The brief.</h2>
            <p>{study.brief}</p>
          </section>
          <section>
            <h2>How I built it.</h2>
            {study.decisions.map((item) => (
              <div className="decision" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </section>
          {(slug === "conin" || slug === "dx-chart") && (
            <figure className="pipeline">
              <figcaption>
                {slug === "conin" ? "The property analysis pipeline" : "From encounter to reviewed chart"}
              </figcaption>
              <ol>
                {(slug === "conin" ? CONIN_FLOW : DX_FLOW).map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </figure>
          )}
          {study.cover && (
            <figure className="case-figure">
              <ProjectArt study={study} large />
              <figcaption>{study.cover.alt}</figcaption>
            </figure>
          )}
          {slug === "crawler" && (
            <figure className="case-figure mobile-figure">
              <div className="case-mobile-gallery">
                <Image
                  src="/assets/images/projects/crawler-claim.webp"
                  width={600}
                  height={1300}
                  sizes="(max-width: 700px) 33vw, 22vw"
                  alt="Claiming a venue deal in Crawler"
                />
                <Image
                  src="/assets/images/projects/crawler-saved.webp"
                  width={600}
                  height={1300}
                  sizes="(max-width: 700px) 33vw, 22vw"
                  alt="A collection of saved places in Crawler"
                />
              </div>
              <figcaption>Claiming an offer and saving a place for later</figcaption>
            </figure>
          )}
          {slug === "conin" && (
            <figure className="case-figure detail-image">
              <Image
                src="/assets/images/projects/conin-property.webp"
                width={1600}
                height={1148}
                alt="Conin's property analysis interface on a tablet"
                sizes="(max-width: 700px) 94vw, 60vw"
              />
              <figcaption>The investment view for a single property</figcaption>
            </figure>
          )}
          <section className="case-outcome">
            <h2>The outcome.</h2>
            <p>{study.outcome}</p>
            {study.outcomeLink && (
              <a className="text-link" href={study.outcomeLink.href}>
                {study.outcomeLink.label} <span aria-hidden="true">↗</span>
              </a>
            )}
          </section>
        </div>
      </div>
      <Link className="next-case" href={`/work/${next.slug}`}>
        <span className="eyebrow">Next case study</span>
        <strong>{next.name}</strong>
        <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
