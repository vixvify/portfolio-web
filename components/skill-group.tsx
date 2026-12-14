import { PixelMark, type PixelMotif } from "./pixel-mark";

type SkillGroupProps = {
  title: string;
  icon: PixelMotif;
  items: {
    name: string;
    icon?: string;
    iconUrl?: string;
    iconText?: string;
    color: string;
  }[];
};

export function SkillGroup({ title, icon, items }: SkillGroupProps) {
  return (
    <div className="stack-group">
      <h3 className="stack-group-title">
        <PixelMark name={icon} />
        {title}
      </h3>
      <ul className="skill-list">
        {items.map((item) => (
          <li key={item.name} className="skill-item">
            <span className="flex size-5 shrink-0 items-center justify-center">
              {item.iconUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.iconUrl} alt="" aria-hidden="true" className="size-5 object-contain" />
              ) : item.iconText ? (
                <span aria-hidden="true" className="font-mono text-xs font-bold text-[var(--signal)]">
                  {item.iconText}
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="size-5 shrink-0"
                  style={{
                    background: `color-mix(in srgb, ${item.color} 80%, white)`,
                    mask: `url(https://cdn.simpleicons.org/${item.icon}) center / contain no-repeat`,
                    WebkitMask: `url(https://cdn.simpleicons.org/${item.icon}) center / contain no-repeat`,
                  }}
                />
              )}
            </span>
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
