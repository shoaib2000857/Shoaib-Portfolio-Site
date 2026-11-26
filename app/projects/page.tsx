import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCatalog } from "../components/ProjectCatalog";
import { projectArchiveItems } from "../data/projectArchive";
import { projects } from "../data/work";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected engineering projects in numerical optimization, operating systems, applied AI, and robotics.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main id="main" className="wrap interior">
      <header className="interior-head project-intro">
        <div>
          <p className="eyebrow">Work</p>
          <h1>Projects</h1>
          <p>
            Selected work across numerical optimization, operating systems, applied AI, and
            robotics.
          </p>
        </div>
        <Link href="/projects/archive" className="button button-outline">
          Repository archive <span className="mono">{projectArchiveItems.length}</span>{" "}
          <span aria-hidden="true">↗</span>
        </Link>
      </header>
      <ProjectCatalog projects={projects} />
    </main>
  );
}
