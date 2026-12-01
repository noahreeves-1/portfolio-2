import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { type CaseStudy } from "../content";

type ArtProps = { study: CaseStudy; large?: boolean; product?: boolean };

export function ProjectArt({ study, large = false, product = false }: ArtProps) {
  const sizes = large ? "(max-width: 700px) 96vw, 75vw" : "(max-width: 700px) 94vw, 32vw";
  const base = "/assets/images/projects/";
  const cover = product ? undefined : study.cover;
  return (
    <div className={`project-art art-${study.slug}${cover ? " photo-cover" : ""}`}>
      {cover && !large && study.slug === "knoxlabs" && (
        <Image
          className="portal-backdrop"
          src={base + "knoxlabs.webp"}
          width={study.imageSize[0]}
          height={study.imageSize[1]}
          alt=""
          sizes={sizes}
        />
      )}
      {study.slug === "crawler" ? (
        <div className="phone-pair">
          <Image
            src={base + "crawler-map.webp"}
            alt="Crawler’s map of nearby happy hours"
            width={600}
            height={1300}
            sizes={sizes}
          />
          <Image
            src={base + "crawler-deal.webp"}
            alt="Venue specials in Crawler"
            width={600}
            height={1300}
            sizes={sizes}
          />
        </div>
      ) : (
        <Image
          src={cover?.src ?? base + study.slug + ".webp"}
          alt={cover?.alt ?? study.caption}
          width={cover?.width ?? study.imageSize[0]}
          height={cover?.height ?? study.imageSize[1]}
          sizes={sizes}
        />
      )}
    </div>
  );
}

export function ProjectCard({ study, index }: { study: CaseStudy; index: number }) {
  return (
    <Link
      prefetch={false}
      className="project-card"
      data-reveal
      aria-label={`Read the ${study.name} case study`}
      href={`/work/${study.slug}`}
    >
      <div className="project-cover">
        <ProjectArt study={study} />
        <span className="cover-brand" aria-hidden="true">
          <BrandMark name={study.name} />
        </span>
        <span className="card-index" aria-hidden="true">
          [{String(index + 1).padStart(2, "0")}]
        </span>
        <span className="card-open" aria-hidden="true">
          <i>+</i>
          <i>↗</i>
        </span>
      </div>
      <div className="project-caption">
        <h3>{study.name}</h3>
        <p>{study.category}</p>
      </div>
    </Link>
  );
}
