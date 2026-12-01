import Image from "next/image";
import Link from "next/link";
import { CASES, CLIENT_WORK, projectSlug, RESULTS, STARTUPS, type Entry } from "../content";
import { StackChips, TechSprite } from "./lib/StackChips";

const groups = [
  { title: "My own products", entries: STARTUPS.entries, id: "my-products" },
  { title: "Client work at OSMOS", entries: CLIENT_WORK.org.entries },
  { title: "Independent client work", entries: CLIENT_WORK.entries },
];

function CatalogEntry({ entry }: { entry: Entry }) {
  const slug = projectSlug(entry.name);
  const study = CASES.find((item) => item.slug === slug);
  const result = RESULTS.find((item) => item.name === entry.name);
  return (
    <article className="catalog-entry" id={slug}>
      <div className="catalog-title">
        <h3>{entry.name}</h3>
        <span>{entry.when}</span>
      </div>
      <div className="catalog-info">
        <p>{entry.desc}</p>
        {entry.credit && <p className="catalog-credit">{entry.credit}</p>}
        {study?.cover && (
          <>
            <Image
              className="index-preview"
              src={study.cover.src}
              alt={study.cover.alt}
              width={study.cover.width}
              height={study.cover.height}
              sizes="(max-width: 700px) 90vw, 32vw"
            />
            {result && <p className="catalog-result">{result.text}</p>}
          </>
        )}
        {entry.stack && <StackChips stack={entry.stack} />}
      </div>
      <div className="catalog-actions">
        {study && (
          <Link className="text-link" href={`/work/${slug}`}>
            Case study <span aria-hidden="true">↗</span>
          </Link>
        )}
        {entry.url && (
          <a className="text-link" href={entry.url}>
            Visit product <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

export function Experience() {
  return (
    <div className="catalog">
      <TechSprite />
      {groups.map((group) => (
        <section className="catalog-group" key={group.title} id={group.id}>
          <h2>
            {group.title} <small>[{group.entries.length}]</small>
          </h2>
          {group.id === "my-products" && (
            <nav aria-label="My own products" className="product-jumps">
              {group.entries.map(({ name }) => (
                <a key={name} className="text-link" href={`#${projectSlug(name)}`}>
                  {name} <span aria-hidden="true">↓</span>
                </a>
              ))}
            </nav>
          )}
          {group.entries.map((entry) => (
            <CatalogEntry key={entry.name} entry={entry} />
          ))}
        </section>
      ))}
    </div>
  );
}
