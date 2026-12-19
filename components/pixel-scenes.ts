export type Scene = "studio" | "sunset" | "night" | "skyline" | "archive";

type Brush = CanvasRenderingContext2D;
const gold = "#ffd284";
const cream = "#fff3cd";
const coral = "#ff6959";

function pixel(ctx: Brush, x: number, y: number, color: string, width = 1, height = 1) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), width, height);
}

function star(ctx: Brush, x: number, y: number, radius: number) {
  pixel(ctx, x - radius, y, gold, radius * 2 + 1);
  pixel(ctx, x, y - radius, gold, 1, radius * 2 + 1);
  pixel(ctx, x, y, cream);
}

function flock(ctx: Brush, time: number, width: number, height: number) {
  const lead = ((time + 4) % 15) / 12;
  for (let i = 0; i < 7; i++) {
    const offset = Math.ceil(i / 2);
    const x = lead * (width + 90) - 24 - offset * 17;
    const y = height * (.42 + .12 * Math.sin(lead * 6)) +
      (i % 2 ? -1 : 1) * offset * 5 + Math.sin(time * 2 + i) * 2;
    const wing = Math.round(Math.sin(time * 9 + i * 1.7));
    const ink = "#471325";
    pixel(ctx, x, y, ink, 2);
    for (const side of [-1, 1]) {
      pixel(ctx, side < 0 ? x - 2 : x + 2, y + wing, ink, 2);
      pixel(ctx, side < 0 ? x - 3 : x + 4, y + (wing === 0 ? -1 : wing * 2), ink);
    }
  }
}

const cat = [
  "        #   #",
  "        ## ##",
  "#      ######",
  "##     ### ##",
  " #######+####",
  "  ########## ",
  "  ########   ",
];

// The screen, window panes and cup are registered to the original studio artwork.
function studio(ctx: Brush, time: number, petAge: number) {
  ctx.save();
  ctx.scale(ctx.canvas.width / 624, ctx.canvas.height / 280);
  ctx.save();
  ctx.beginPath();
  ctx.rect(280, 64, 115, 21);
  ctx.rect(401, 64, 147, 51);
  ctx.rect(555, 64, 63, 22);
  ctx.clip();
  ctx.translate(280, 50);
  flock(ctx, time, 338, 66);
  ctx.restore();

  // Red beacons on the two antennas, reflected highlights on the glass.
  if (time % 2 < .45) pixel(ctx, 345, 92, cream, 2, 2);
  if (time % 2.6 < .4) pixel(ctx, 584, 87, coral, 2, 2);
  for (let i = 0; i < 24; i++) {
    const phase = (time * .33 + i / 24) % 1;
    ctx.globalAlpha = .36 * Math.sin(phase * Math.PI);
    pixel(ctx, 476 + 4 * Math.sin(phase * 8 - time * 2), 216 - phase * 29, cream, 2, 2);
  }

  // A tiny two-frame runner on the CRT jumps when the window cat is petted.
  ctx.globalAlpha = 1;
  const jump = petAge < .85 ? Math.sin(Math.PI * petAge / .85) : 0;
  const stride = Math.floor(time * 6) % 2;
  const x = 406 + Math.round(5 * Math.sin(time * 1.6));
  const y = Math.round(188 - jump * 11) + stride;
  cat.forEach((row, dy) => {
    for (let dx = 0; dx < row.length; dx++) {
      if (row[dx] !== " ") pixel(ctx, x + dx, y + dy, row[dx] === "+" ? coral : gold);
    }
  });
  pixel(ctx, x + 2 + stride * 2, y + 7, gold, 2);
  pixel(ctx, x + 9 - stride, y + 7, gold, 2);
  for (let i = 0; i < 8; i++) {
    pixel(ctx, 389 + ((i * 6 - time * 17 % 48 + 48) % 48), 197, "#d95140", 4);
  }
  if (petAge < 1.4) {
    for (let i = 0; i < 9; i++) {
      const angle = Math.PI * i / 8;
      const distance = 22 + petAge * 26;
      ctx.globalAlpha = 1 - petAge / 1.4;
      star(ctx, 525 + distance * Math.cos(angle), 126 - distance * Math.sin(angle), i % 2 + 1);
    }
  }
  ctx.restore();
}

function night(ctx: Brush, time: number, width: number, height: number) {
  for (let i = 0; i < 26; i++) {
    const pulse = Math.sin(time * 2 + i * 7);
    ctx.globalAlpha = .5 + .45 * pulse;
    star(ctx, (i * 137 + 13) % width, (i * 47 + 7) % height, pulse > .88 ? 1 : 0);
  }
  const flight = (time % 5) / 1.25;
  if (flight > 1) return;
  for (let i = 0; i < 38; i++) {
    ctx.globalAlpha = (1 - i / 38) * Math.sin(flight * Math.PI);
    const x = width * (.82 - flight * .4) + i;
    const y = height * (.06 + flight * .52) - i * .32;
    if (i === 0) star(ctx, x, y, 2);
    else pixel(ctx, x, y, i < 12 ? cream : coral);
  }
}

function fireworks(ctx: Brush, time: number, width: number, height: number) {
  const cycle = 7;
  const colors = [gold, coral, cream];
  for (let i = 0; i < 3; i++) {
    const age = (time + cycle + .35 - i * 1.45) % cycle;
    if (age > 2.8) continue;
    const radius = Math.min(height * .2, width * .14);
    const x = width * [.72, .47, .86][i];
    const y = height * [.29, .44, .38][i];
    if (age < .7) {
      const rise = (1 - age / .7) ** 2;
      for (let j = 0; j < 8; j++) {
        ctx.globalAlpha = 1 - j / 8;
        pixel(ctx, x, y + height * .36 * rise + j, gold);
      }
      continue;
    }
    const progress = (age - .7) / 2.1;
    for (let j = 0; j < 44; j++) {
      const angle = j * Math.PI * 2 / 44;
      const speed = radius * (j % 2 ? 1 : .63);
      for (let trail = 0; trail < 3; trail++) {
        const t = Math.max(0, progress - trail * .025);
        const distance = speed * (1 - Math.exp(-5 * t));
        const fall = radius * 1.4 * t * t;
        ctx.globalAlpha = (1 - t) * (1 - trail * .32);
        pixel(ctx, x + Math.cos(angle) * distance, y + Math.sin(angle) * distance + fall,
          j % 4 ? colors[i] : cream);
      }
    }
  }
}

export function drawScene(ctx: Brush, scene: Scene, time: number, petAge: number) {
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width, height);
  ctx.globalAlpha = 1;
  switch (scene) {
    case "studio":
      studio(ctx, time, petAge);
      break;
    case "sunset":
      flock(ctx, time, width, height);
      break;
    case "night":
    case "archive":
      night(ctx, time, width, height);
      break;
    case "skyline":
      fireworks(ctx, time, width, height);
  }
}
