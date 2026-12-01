import Link from "next/link";
import { ProjectArchive } from "@/components/project-archive";
import { PixelMark } from "@/components/pixel-mark";

export default function ProjectsPage() {
  return (
    <main className="projects-archive">
      <div className="projects-archive-shell">
        <header className="projects-archive-header">
          <Link href="/" className="projects-archive-back">Back to home <span aria-hidden="true">↗</span></Link>
        </header>
        <section className="projects-archive-hero">
          <div className="projects-archive-hero-grid">
            <h1>Projects<span className="heading-dot">.</span></h1>
            <span className="archive-stamp" aria-hidden="true">
              <PixelMark name="archive" />
              <PixelMark name="spark" />
            </span>
          </div>
        </section>
        <ProjectArchive />
        <footer className="projects-archive-footer">
          <span>Have something in mind?</span>
          <a href="mailto:asnaweeezor@gmail.com">Let&apos;s talk <span aria-hidden="true">↗</span></a>
          <Link href="/">Back to portfolio ↑</Link>
        </footer>
      </div>
    </main>
  );
}
