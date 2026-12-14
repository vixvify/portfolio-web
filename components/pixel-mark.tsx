export type PixelMotif =
  | "cursor" | "pencil" | "folder" | "film" | "chip" | "case" | "archive" | "mail" | "cat" | "heart"
  | "monitor" | "server" | "robot" | "database" | "cloud" | "flask" | "wrench";

export function PixelMark({ name }: { name: PixelMotif }) {
  return (
    <svg className={`pixel-mark pixel-mark--${name}`} viewBox="0 0 24 24"
      shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <use href={`/pixel-stickers.svg#${name}`} />
    </svg>
  );
}
