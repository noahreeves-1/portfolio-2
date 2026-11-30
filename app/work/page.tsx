import type { Metadata } from "next";
import { Experience } from "../components/Experience";
import { ARCHIVE_INTRO, WORK_COUNT } from "../content";

export const metadata: Metadata = {
  title: "Work",
  description: "The products I’ve built for clients and the products I’ve started myself.",
};

export default function Work() {
  return (
    <main id="main" className="frame inner-page">
      <div className="page-heading">
        <p className="eyebrow">Project index</p>
        <h1>
          Work<sup>[{WORK_COUNT}]</sup>
        </h1>
        <p className="page-lead">{ARCHIVE_INTRO}</p>
      </div>
      <Experience />
    </main>
  );
}
