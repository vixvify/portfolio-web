import {
  backend,
  database,
  frontend,
  ai,
  infrastructure,
  tools,
  testing,
} from "@/data/portfolio";
import { SkillGroup } from "./skill-group";
import { PixelMark } from "./pixel-mark";

export function StackSection() {
  const groups = [
    { title: "Frontend", icon: "monitor", items: frontend },
    { title: "Backend", icon: "server", items: backend },
    { title: "AI", icon: "robot", items: ai },
    { title: "Database", icon: "database", items: database },
    { title: "Infrastructure", icon: "cloud", items: infrastructure },
    { title: "Testing", icon: "flask", items: testing },
    { title: "Tools", icon: "wrench", items: tools },
  ] as const;

  return (
    <section id="stack" className="section-block">
      <div data-scroll-motion className="section-heading">
        <h2 className="pixel-heading">
          <PixelMark name="chip" />
          <span>
            Toolkit<span className="heading-dot">.</span>
          </span>
        </h2>
      </div>
      <div className="stack-grid">
        {groups.map((group) => (
          <div key={group.title} data-scroll-motion className="stack-column">
            <SkillGroup {...group} />
          </div>
        ))}
      </div>
    </section>
  );
}
