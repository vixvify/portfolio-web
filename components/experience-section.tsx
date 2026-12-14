import { experience } from "@/data/portfolio";
import { PixelMark } from "./pixel-mark";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-block">
      <div data-scroll-motion className="section-heading">
        <h2 className="pixel-heading">
          <PixelMark name="case" />
          <span>Experience<span className="heading-dot">.</span></span>
        </h2>
      </div>

      <ol className="experience-list">
        {experience.map((item) => (
          <li key={`${item.company}-${item.role}`} data-scroll-motion className="experience-item" aria-current={item.current ? "time" : undefined}>
            <div className="experience-period">
              <span>{item.period}</span>
              <span>{item.type}</span>
            </div>
            <h3>{item.role}</h3>
            <p>{item.company}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
