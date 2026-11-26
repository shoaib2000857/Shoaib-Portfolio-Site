"use client";

import { useState } from "react";
import type { ProjectArchiveItem } from "../data/projectArchive";

export function ProjectsArchiveClient({ projects }: { projects: ProjectArchiveItem[] }) {
  const [query, setQuery] = useState("");
  const [source, setSource] = useState("");
  const [kind, setKind] = useState("");
  const [owner, setOwner] = useState("");
  const [language, setLanguage] = useState("");
  const owners = [...new Set(projects.map((project) => project.owner))].sort();
  const languages = [
    ...new Set(projects.flatMap((project) => (project.language ? [project.language] : []))),
  ].sort();
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const visible = projects.filter((project) => {
    const haystack = [
      project.fullName,
      project.language,
      project.source,
      project.kind,
      project.year,
    ]
      .join(" ")
      .toLowerCase();
    return (
      terms.every((term) => haystack.includes(term)) &&
      (!source || project.source === source) &&
      (!kind || project.kind === kind) &&
      (!owner || project.owner === owner) &&
      (!language || project.language === language)
    );
  });

  return (
    <>
      <div className="archive-filters">
        <label>
          Search
          <input
            type="search"
            placeholder="Repository, language, or year"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          Source
          <select value={source} onChange={(event) => setSource(event.target.value)}>
            <option value="">All sources</option>
            <option>Personal</option>
            <option>Team</option>
          </select>
        </label>
        <label>
          Kind
          <select value={kind} onChange={(event) => setKind(event.target.value)}>
            <option value="">All kinds</option>
            <option>Original</option>
            <option>Fork</option>
          </select>
        </label>
        <label>
          Owner
          <select value={owner} onChange={(event) => setOwner(event.target.value)}>
            <option value="">All owners</option>
            {owners.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          Language
          <select value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="">All languages</option>
            {languages.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="mono result-count" aria-live="polite">
        Showing {visible.length} of {projects.length} repositories
      </p>
      {visible.length ? (
        <ul className="archive-list">
          {visible.map((project) => (
            <li key={project.fullName}>
              <a href={project.githubUrl} className="archive-item">
                <span>
                  <strong>{project.name}</strong>
                  <small>{project.fullName}</small>
                </span>
                <span className="archive-item-meta mono">
                  {[project.language, project.kind, project.year].filter(Boolean).join(" · ")}
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="archive-empty">No repositories match these filters.</p>
      )}
    </>
  );
}
