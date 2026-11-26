"use client";

import { useState } from "react";
import type { Work } from "../data/work";
import { WorkCard } from "./WorkCard";

const areas = ["All", "Systems", "Applied AI", "Robotics"] as const;

export function ProjectCatalog({ projects }: { projects: Work[] }) {
  const [area, setArea] = useState<(typeof areas)[number]>("All");
  const visible = projects.filter((project) => area === "All" || project.area === area);

  return (
    <>
      <div className="catalog-controls">
        <div role="group" aria-label="Project category" className="filters">
          {areas.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={area === item}
              onClick={() => setArea(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <span className="mono result-count" aria-live="polite">
          {visible.length} {visible.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <div className="work-grid">
        {visible.map((project) => (
          <WorkCard key={project.slug} project={project} index={projects.indexOf(project)} />
        ))}
      </div>
    </>
  );
}
