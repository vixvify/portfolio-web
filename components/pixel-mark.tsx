import type { CSSProperties } from "react";

const sprites = {
  folder: [
    ".......",
    "###....",
    "#..####",
    "#######",
    "#.....#",
    "#.....#",
    "#######",
  ],
  film: [
    "#######",
    "#..#..#",
    "#######",
    "#.....#",
    "#######",
    "#..#..#",
    "#######",
  ],
  chip: [
    "..#.#..",
    ".#####.",
    "##...##",
    ".#.#.#.",
    "##...##",
    ".#####.",
    "..#.#..",
  ],
  flag: [
    ".#####.",
    ".#...##",
    ".#....#",
    ".######",
    ".#.....",
    ".#.....",
    "###....",
  ],
  mail: [
    ".......",
    "#######",
    "##...##",
    "#.#.#.#",
    "#..#..#",
    "#.....#",
    "#######",
  ],
  spark: [
    "...#...",
    "...#...",
    "..###..",
    "#######",
    "..###..",
    "...#...",
    "...#...",
  ],
  archive: [
    "#######",
    "#.....#",
    "#..#..#",
    "#######",
    "#.....#",
    "#..#..#",
    "#######",
  ],
} as const;

export function PixelMark({ name }: { name: keyof typeof sprites }) {
  const pixels = sprites[name].flatMap((row, y) =>
    [...row].flatMap((cell, x) =>
      cell === "#" ? [`${x}em ${y}em currentColor`] : [],
    ),
  );

  return (
    <span
      aria-hidden="true"
      className="pixel-mark"
      style={{ "--pixels": pixels.join(", ") } as CSSProperties}
    />
  );
}
