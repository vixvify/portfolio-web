import { backend, database, frontend, infrastructure, tools } from "@/data/portfolio";
import { SkillGroup } from "./skill-group";
import { PixelMark } from "./pixel-mark";

export function StackSection() {
  const groups = [
    { title: "Frontend", items: frontend },
    { title: "Backend", items: backend },
    { title: "Database", items: database },
    { title: "Infrastructure", items: infrastructure },
    { title: "Tools", items: tools },
  ];

  return (
    <section id="stack" className="section-block">
      <div data-scroll-motion="heading" className="section-heading">
        <h2 className="pixel-heading">
          <PixelMark name="chip" />
          <span>Toolkit<span className="heading-dot">.</span></span>
        </h2>
      </div>
      <div className="stack-grid">
        {groups.map((group) => (
          <div key={group.title} data-scroll-motion="stack" className="stack-column">
            <SkillGroup title={group.title} items={group.items} />
          </div>
        ))}
      </div>
    </section>
  );
}
