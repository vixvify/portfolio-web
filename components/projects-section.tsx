import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import { PixelMark } from "./pixel-mark";
import { ProjectTitle } from "./project-title";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-block">
      <div data-scroll-motion className="section-heading">
        <h2 className="pixel-heading">
          <PixelMark name="folder" />
          <span>Selected work<span className="heading-dot">.</span></span>
        </h2>
        <Link href="/projects" className="collection-link">
          See all projects
          <span aria-hidden="true">
            <svg viewBox="0 0 12 12" width="18" height="18" fill="currentColor" shapeRendering="crispEdges">
              <path d="M4 1h7v7H9V5H8v1H7v1H6v1H5v1H4v1H3v1H1V9h1V8h1V7h1V6h1V5h1V4h1V3H4z" />
            </svg>
          </span>
        </Link>
      </div>
      <div className="work-gallery">
        {projects.map((project) => (
          <article
            key={project.name}
            data-scroll-motion
            className="work-print"
          >
            <div className="work-cover">
              {project.image && <Image src={project.image} alt={`${project.name} preview`} fill sizes="(min-width: 1200px) 38vw, (min-width: 700px) 45vw, 94vw" className="object-cover" />}
            </div>
            <div className="print-caption">
              <p className="project-type">{project.type}</p>
              <ProjectTitle project={project} />
              <p className="technology">{project.stack.join(" · ")}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
