import { allProjects, type Project } from "@/data/portfolio";
import { PreviewVideo } from "./preview-video";
import { PixelMark } from "./pixel-mark";
import { ProjectRepoLink } from "./project-repo-link";

const previewProjects = allProjects.filter(
  (project): project is Project & { previewVideo: string } =>
    Boolean(project.previewVideo?.trim()),
);

export function LivePreviewSection() {
  if (previewProjects.length === 0) return null;

  return (
    <section id="live-preview" aria-labelledby="live-preview-heading" className="live-preview">
      <div className="atlas-body">
        <div data-scroll-motion="heading" className="section-heading">
          <h2 id="live-preview-heading" className="pixel-heading">
            <PixelMark name="film" />
            <span>Live preview<span className="heading-dot">.</span></span>
          </h2>
        </div>
        <div className="work-gallery">
          {previewProjects.map((project, index) => (
            <article
              key={project.name}
              data-scroll-motion={index % 2 === 0 ? "card-left" : "card-right"}
              className="work-print"
            >
              <div className="work-cover">
                <PreviewVideo
                  name={project.name}
                  src={project.previewVideo}
                  poster={project.image}
                  captions={project.previewCaptions}
                />
              </div>
              <div className="print-caption">
                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  <ProjectRepoLink project={project} />
                </div>
                <p className="preview-description">
                  {project.previewDescription ?? project.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
