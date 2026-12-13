type PixelMotif = "cursor" | "pencil" | "folder" | "film" | "chip" | "case" | "archive" | "mail" | "cat" | "heart";

export function PixelMark({ name }: { name: PixelMotif }) {
  return (
    <svg className={`pixel-mark pixel-mark--${name}`} viewBox="0 0 24 24"
      shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <use href={`/pixel-stickers.svg#${name}`} />
    </svg>
  );
}
