import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageMotion } from "@/components/page-motion";
import { PixelMark } from "@/components/pixel-mark";
import { PixelScene } from "@/components/pixel-scene";
import { PreviewVideo } from "@/components/preview-video";
import { ProjectRepoLink } from "@/components/project-repo-link";
import { allProjects } from "@/data/portfolio";
import { projectDetailsBySlug } from "@/data/project-details";
import styles from "./project.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects.map(({ slug }) => ({ slug }));
}

function getProject(slug: string) {
  const project = allProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug);
  return { title: `${project.name} | vixvify`, description: project.description };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  const { overview, techStack, contributors } = projectDetailsBySlug[project.slug];
  const comingSoon = project.image === "/coming-soon.png";
  const next = allProjects[(allProjects.indexOf(project) + 1) % allProjects.length];

  return (
    <main className="projects-archive dark-band">
      <div className={`projects-archive-shell ${styles.shell}`}>
        <nav className={styles.nav} aria-label="Portfolio">
          <Link className="projects-archive-back" href="/projects">← All projects</Link>
          <Link className="projects-archive-back" href="/">Home ↑</Link>
        </nav>
        <header className={styles.hero}>
          <PixelScene scene="night" />
          <div>
            <p className="project-type">{project.type}</p>
            <h1>{project.name}<span className="heading-dot">.</span></h1>
            <ProjectRepoLink project={project} />
          </div>
          <div className={styles.media}>
            {project.previewVideo ? (
              <PreviewVideo name={project.name} src={project.previewVideo} poster={project.image} captions={project.previewCaptions} />
            ) : (
              <Image src={project.image} fill sizes="(max-width: 760px) 90vw, 560px"
                className={comingSoon ? "object-cover" : "object-contain"}
                alt={comingSoon ? "Preview coming soon" : `${project.name} preview`} />
            )}
          </div>
        </header>
        <div className={styles.sections}>
          <section className={styles.overview}>
            <h2 className="pixel-heading"><PixelMark name="folder" />Overview</h2>
            {overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
          <section className={styles.stack}>
            <h2 className="pixel-heading"><PixelMark name="chip" />Tech stack</h2>
            {techStack.map(({ category, technologies }) => (
              <div key={category}>
                <h3 className="project-type">{category}</h3>
                <ul>
                  {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </div>
            ))}
          </section>
          <section className={styles.people}>
            <h2 className="pixel-heading"><PixelMark name="cat" />Contributors</h2>
            <ul>
              {contributors.map(({ username, name, role, contribution }) => (
                <li key={username}>
                  <a href={`https://github.com/${username}`} target="_blank" rel="noreferrer">
                    <Image src={`https://github.com/${username}.png`} alt="" width={36} height={36} unoptimized />
                    {name} <span aria-hidden="true">↗︎</span>
                  </a>
                  {role && <strong>{role}</strong>}
                  {contribution && <p>{contribution}</p>}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <footer className={styles.footer}>
          <span className="project-type">Next project</span>
          <Link href={`/projects/${next.slug}`}>{next.name} →</Link>
        </footer>
      </div>
      <PageMotion />
    </main>
  );
}
