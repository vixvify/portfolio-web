import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { ProjectRepoLink } from "./project-repo-link";

export function ProjectTitle({ project, as: Heading = "h3" }: { project: Project; as?: "h2" | "h3" }) {
  return (
    <div className="project-title-row">
      <Heading>
        <Link href={`/projects/${project.slug}`} className="project-details-link">
          {project.name}{" "}
          <svg aria-hidden="true" viewBox="0 0 12 12" fill="currentColor" shapeRendering="crispEdges">
            <path d="M5 1h2v2h2v2h2v2H9v2H7v2H5V9h2V7H1V5h6V3H5z" />
          </svg>
        </Link>
      </Heading>
      <ProjectRepoLink project={project} />
    </div>
  );
}
