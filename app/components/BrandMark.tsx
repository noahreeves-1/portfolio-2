import Image from "next/image";
import { CLIENT_LOGOS } from "../content";

const marks: Record<string, string> = {
  ...CLIENT_LOGOS,
  "Dx-Chart": "/dx-chart-logo.png",
  Muffin: "/muffin-white.svg",
};
const wordmarks = new Set(["Knoxlabs", "Muffin", "BumpSeat", "HeyMe"]);

export function BrandMark({ name }: { name: string }) {
  const src = marks[name];
  const fullWordmark = wordmarks.has(name);
  return (
    <span data-brand={name} className={fullWordmark ? "brand-mark full-mark" : "brand-mark"}>
      {src && <Image src={src} alt={fullWordmark ? name : ""} width={fullWordmark ? 136 : 40} height={36} />}
      {!fullWordmark && <span>{name}</span>}
    </span>
  );
}
