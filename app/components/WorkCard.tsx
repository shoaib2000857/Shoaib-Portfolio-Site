import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Work } from "../data/work";

export function WorkCard({ project }: { project: Work }) {
  return (
    <article className="project-entry" data-reveal>
      <Link href={`/projects/${project.slug}`}>
        <div className="project-heading">
          <p className="eyebrow">
            {project.category}
            {project.privateSource && " · Private source"}
          </p>
          <h3>{project.name}</h3>
        </div>
        <div className="project-abstract">
          <p>{project.summary}</p>
          <span>{project.stack.slice(0, 3).join(" / ")}</span>
        </div>
        <ArrowUpRight className="entry-arrow" size={22} aria-hidden="true" />
      </Link>
    </article>
  );
}

export function Stack({ items }: { items: readonly string[] }) {
  return (
    <ul className="stack" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
