import Link from "next/link";
import { ProjectArchive } from "@/components/project-archive";
import { PixelMark } from "@/components/pixel-mark";

export default function ProjectsPage() {
  return (
    <main className="projects-archive dark-band">
      <div className="projects-archive-shell">
        <header className="projects-archive-header">
          <Link href="/" className="projects-archive-back"><span aria-hidden="true">←</span> Back to home</Link>
        </header>
        <section className="projects-archive-hero">
          <h1>Projects<span className="heading-dot">.</span></h1>
          <span className="archive-stamp" aria-hidden="true">
            <PixelMark name="archive" />
            <PixelMark name="spark" />
          </span>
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
