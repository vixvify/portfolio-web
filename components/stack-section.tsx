import { backend, database, frontend, infrastructure, tools } from "@/data/portfolio";
import { SkillGroup } from "./skill-group";

export function StackSection() {
  return (
    <section id="stack" className="section-block">
      <div className="section-heading">
        <div>
          <h2>Toolkit<span className="heading-dot">.</span></h2>
        </div>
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
