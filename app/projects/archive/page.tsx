import type { Metadata } from "next";
import Link from "next/link";
import { projectArchiveItems } from "../../data/projectArchive";
import { ProjectsArchiveClient } from "../ProjectsArchiveClient";

export const metadata: Metadata = {
  title: "Repository archive",
  description: "Search public personal, team, coursework, and open-source repositories.",
  alternates: { canonical: "/projects/archive" },
};

export default function ArchivePage() {
  return (
    <main id="main" className="wrap interior">
      <Link href="/projects" className="text-link breadcrumb">
        ← All projects
      </Link>
      <header className="interior-head">
        <p className="eyebrow">Public GitHub inventory</p>
        <h1>Repository archive</h1>
        <p>
          Personal builds, team projects, coursework, experiments, and open-source contributions.
        </p>
      </header>
      <ProjectsArchiveClient projects={projectArchiveItems} />
    </main>
  );
}
