import { backend, database, frontend, infrastructure, tools } from "@/data/portfolio";
import { SkillGroup } from "./skill-group";
import { PixelMark } from "./pixel-mark";

export function StackSection() {
  return (
    <section id="stack" className="section-block">
      <div className="section-heading">
        <h2 className="pixel-heading">
          <PixelMark name="chip" />
          <span>Toolkit<span className="heading-dot">.</span></span>
        </h2>
      </div>
      <div className="stack-grid">
        <div className="stack-column">
          <SkillGroup title="Frontend" items={frontend} />
        </div>
        <div className="stack-column">
          <SkillGroup title="Backend" items={backend} />
        </div>
        <div className="stack-column">
          <SkillGroup title="Database" items={database} />
        </div>
        <div className="stack-column">
          <SkillGroup title="Infrastructure" items={infrastructure} />
        </div>
        <div className="stack-column">
          <SkillGroup title="Tools" items={tools} />
        </div>
      </div>
    </section>
  );
}
