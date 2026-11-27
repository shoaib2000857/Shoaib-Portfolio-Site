"use client";

import { useState } from "react";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import type { Work } from "../data/work";
import { WorkCard } from "./WorkCard";

const areas = ["All", "Systems", "Applied AI", "Robotics"] as const;

export function ProjectCatalog({ projects }: { projects: Work[] }) {
  const [area, setArea] = useState("All");
  const visible = projects.filter((project) => area === "All" || project.area === area);
  return (
    <>
      <div className="catalog-controls">
        <ToggleGroup.Root
          type="single"
          value={area}
          onValueChange={(next) => {
            if (next) setArea(next);
          }}
          aria-label="Project category"
          className="filters"
        >
          {areas.map((item) => (
            <ToggleGroup.Item key={item} value={item}>
              {item}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
        <span className="mono result-count" aria-live="polite">
          {visible.length} {visible.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <div className="project-list">
        {visible.map((project) => (
          <WorkCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
