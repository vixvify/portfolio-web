"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/data/portfolio";
import { ProjectTitle } from "./project-title";

export function ProjectArchive({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", ...new Set(projects.flatMap((project) => project.stack))];
  const visible = projects.filter((project) => filter === "All" || project.stack.includes(filter));

  return (
    <div className="archive-catalog">
      <div className="archive-toolbar">
        <div className="archive-filters" role="group" aria-label="Filter projects by technology">
          {filters.map((item) => (
            <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
              {item}{item === "All" && <span>{projects.length}</span>}
            </button>
          ))}
        </div>
        <p className="archive-results" aria-live="polite">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      </div>
      <section key={filter} className="projects-archive-grid" aria-label="Projects">
        {visible.map((project) => (
          <article
            key={project.name}
            data-scroll-motion
            className="projects-archive-card"
          >
            <div className="projects-archive-card-media">
              {project.image ? <Image src={project.image} alt={`${project.name} preview`} fill sizes="(max-width: 760px) 92vw, (min-width: 1440px) 620px, 43vw" className="object-cover" /> : <div className="projects-archive-card-empty">Preview coming soon</div>}
            </div>
            <div className="projects-archive-card-body">
              <span className="projects-archive-card-type">{project.type}</span>
              <ProjectTitle as="h2" project={project} />
              <p>{project.description}</p>
              <div className="projects-archive-card-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
