import type { Project } from "@/data/portfolio";

export function ProjectRepoLink({ project }: { project: Project }) {
  if (!project.repoUrl) return null;

  return (
    <a className="project-repo-link" href={project.repoUrl} target="_blank" rel="noreferrer"
      aria-label={`GitHub repository for ${project.name}`}>
      GitHub <span aria-hidden="true">↗︎</span>
    </a>
  );
}
