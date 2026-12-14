import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import { PixelMark } from "./pixel-mark";
import { ProjectRepoLink } from "./project-repo-link";

function getGithubAvatarUrl(username: string) {
  return `https://github.com/${username}.png`;
}

function Collaborators({ index }: { index: number }) {
  const project = projects[index];
  if (!project.collaborators) return null;

  return (
    <div className="mt-5 flex items-center gap-3">
      <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--muted)]">With</span>
      <div className="flex -space-x-2">
        {project.collaborators.map((collaborator) => {
          const name = collaborator.name ?? collaborator.username;
          const avatar = collaborator.avatarUrl || getGithubAvatarUrl(collaborator.username);
          return (
            <a
              key={collaborator.username}
              href={`https://github.com/${collaborator.username}`}
              target="_blank"
              rel="noreferrer"
              title={name}
              className="relative inline-block transition-transform hover:-translate-y-1"
            >
              <Image src={avatar} alt={name} width={28} height={28} unoptimized className="size-7 rounded-full border border-[var(--line)] bg-[var(--paper)]" />
            </a>
          );
        })}
      </div>
    </div>
  );
}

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
        {projects.map((project, index) => (
          <article
            key={project.name}
            data-scroll-motion
            className="work-print"
          >
            <div className="work-cover">
              {project.image && <Image src={project.image} alt={`${project.name} preview`} fill sizes="(min-width: 1200px) 38vw, (min-width: 700px) 45vw, 94vw" className="object-cover" />}
            </div>
            <div className="print-caption">
              <div>
                <p className="project-type">{project.type}</p>
                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  <ProjectRepoLink project={project} />
                </div>
              </div>
              <details>
                <summary aria-label={`Details for ${project.name}`}>Details</summary>
                <p>{project.description}</p>
                <p className="technology">{project.stack.join(" · ")}</p>
                <Collaborators index={index} />
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
