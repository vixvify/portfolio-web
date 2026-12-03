"use client";

import Image from "next/image";
import { useState } from "react";
import { allProjects } from "@/data/portfolio";
import { ProjectRepoLink } from "./project-repo-link";

const filters = ["All", ...new Set(allProjects.flatMap((project) => project.stack))];

export function ProjectArchive() {
  const [filter, setFilter] = useState("All");
  const visible = allProjects.filter((project) => filter === "All" || project.stack.includes(filter));

  return (
    <div className="archive-catalog">
      <div className="archive-toolbar">
        <div className="archive-filters" role="group" aria-label="Filter projects by technology">
          {filters.map((item) => (
            <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
              {item}{item === "All" && <span>{allProjects.length}</span>}
            </button>
          ))}
        </div>
        <p className="archive-results" aria-live="polite">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      </div>
      <section key={filter} className="projects-archive-grid" aria-label="Projects">
        {visible.map((project, index) => (
          <article
            key={project.name}
            data-scroll-motion={index % 2 === 0 ? "slide-left" : "slide-right"}
            className="projects-archive-card"
          >
            <div className="projects-archive-card-media">
              {project.image ? <Image src={project.image} alt={`${project.name} preview`} fill sizes="(max-width: 639px) 92vw, (min-width: 1440px) 328px, 25vw" className="object-cover" /> : <div className="projects-archive-card-empty">Preview coming soon</div>}
            </div>
            <div className="projects-archive-card-body">
              <span className="projects-archive-card-type">{project.type}</span>
              <div className="project-title-row">
                <h2>{project.name}</h2>
                <ProjectRepoLink project={project} />
              </div>
              <p>{project.description}</p>
              <div className="projects-archive-card-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
