import { allProjects, type Project } from "@/data/portfolio";
import { PreviewVideo } from "./preview-video";
import { PixelMark } from "./pixel-mark";

const previewProjects = allProjects.filter(
  (project): project is Project & { previewVideo: string } =>
    Boolean(project.previewVideo?.trim()),
);

export function LivePreviewSection() {
  if (previewProjects.length === 0) return null;

  return (
    <section id="live-preview" aria-labelledby="live-preview-heading" className="live-preview">
      <div className="section-heading">
        <h2 id="live-preview-heading" className="pixel-heading">
          <PixelMark name="film" />
          <span>Live preview<span className="heading-dot">.</span></span>
        </h2>
        <span className="preview-stamp" aria-hidden="true">
          <PixelMark name="play" />
        </span>
      </div>
      <div className="work-gallery">
        {previewProjects.map((project) => (
          <article key={project.name} className="work-print">
            <div className="work-cover">
              <PreviewVideo
                name={project.name}
                src={project.previewVideo}
                poster={project.image}
                captions={project.previewCaptions}
              />
            </div>
            <div className="print-caption">
              <h3>{project.name}</h3>
              <p className="preview-description">
                {project.previewDescription ?? project.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
