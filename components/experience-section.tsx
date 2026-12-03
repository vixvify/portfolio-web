import { experience } from "@/data/portfolio";
import { PixelMark } from "./pixel-mark";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-block">
      <div data-scroll-motion="heading" className="section-heading">
        <h2 className="pixel-heading">
          <PixelMark name="case" />
          <span>Experience<span className="heading-dot">.</span></span>
        </h2>
      </div>

      <div className="experience-list">
        {experience.map((item) => (
          <div key={`${item.company}-${item.role}`} data-scroll-motion="timeline" className="experience-item">
            <div className="experience-period">
              <span className="font-mono text-xs font-semibold text-[var(--muted)] tabular-nums">{item.period}</span>
              <span className="inline-flex w-fit items-center border border-[var(--line)] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[var(--signal)]">{item.type}</span>
            </div>

            <div className="experience-content">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-black tracking-tight sm:text-2xl">{item.role}</h3>
                  {item.current && <span className="current-badge"><i /> now</span>}
                </div>
                <p className="text-sm font-medium text-[var(--muted)]">{item.company}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
