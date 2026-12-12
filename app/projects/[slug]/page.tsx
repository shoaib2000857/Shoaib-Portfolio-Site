import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Stack } from "../../components/WorkCard";
import { projects } from "../../data/work";
import { ObjectiveField } from "../../components/ObjectiveField";
import { ProjectArt } from "../../components/ProjectArt";
import { RadarComparison } from "../../components/RadarComparison";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find(({ slug }) => slug === params.slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default function ProjectPage({ params }: Props) {
  const index = projects.findIndex(({ slug }) => slug === params.slug);
  if (index === -1) notFound();

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <main id="main" className="wrap interior">
      <Link href="/projects" className="text-link breadcrumb">
        ← All projects
      </Link>
      <header className="interior-head detail-head">
        <p className="eyebrow">
          {project.category}
          {project.privateSource && " · Private repository"}
        </p>
        <h1>{project.name}</h1>
        <p>{project.summary}</p>
        <Stack items={project.stack} />
        {project.links.length > 0 && (
          <div className="hero-actions">
            {project.links.map((link) => (
              <a key={link.href} href={link.href} className="button button-outline">
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </header>
      <div className="reading-column">
        {project.slug === "niryukti" && <ObjectiveField />}
        {project.slug === "tattvadrishti" && <ProjectArt slug={project.slug} />}
        {project.slug === "sarpulse" && <RadarComparison />}
        <section data-reveal>
          <h2>Approach</h2>
          <p>{project.approach}</p>
        </section>
        <section data-reveal>
          <h2>Outcome</h2>
          <p>{project.result}</p>
        </section>
        {project.note && (
          <section data-reveal>
            <h2>{project.note.title}</h2>
            <p>{project.note.body}</p>
          </section>
        )}
      </div>
      <Link className="next-project" href={`/projects/${nextProject.slug}`}>
        <span className="eyebrow">Next project</span>
        <strong>{nextProject.name}</strong>
        <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
