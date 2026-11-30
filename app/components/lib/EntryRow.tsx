import Image from "next/image";
import type { Entry } from "../../content";
import { StackChips } from "./StackChips";

export const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;

export function EntryRow({ entry }: { readonly entry: Entry }) {
  const className = entry.current ? "m-row m-now" : "m-row";
  const body = (
    <>
      <div className="m-row-top">
        <span className="m-row-name">
          {entry.current && <span className="m-dot" role="img" aria-label="Working on this now" />}
          <span className="m-t">{entry.name}</span>
          {entry.url && (
            <span className="m-arrow" aria-hidden="true">
              ↗
            </span>
          )}
        </span>
        <span className="m-when">{entry.when}</span>
      </div>
      <p className="m-row-desc">{entry.desc}</p>
      {entry.stack && <StackChips stack={entry.stack} />}
    </>
  );

  return (
    <div className={className}>
      {entry.url ? <a className="block" href={entry.url} {...EXTERNAL}>{body}</a> : body}
      {entry.clients && (
        <figure className="entry-clients">
          <figcaption>Clients at {entry.name}</figcaption>
          <ul>
            {entry.clients.map(({ name, src }) => (
              <li key={name}>
                <Image className="consulting-mark" src={src} alt={name} width={112} height={36} sizes="112px" />
              </li>
            ))}
          </ul>
        </figure>
      )}
    </div>
  );
}
