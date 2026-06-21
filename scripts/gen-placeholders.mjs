/**
 * Zenith Restaurant — M1 placeholder frame generator
 * 5 sahne için 30'ar WebP kare + manifest.json üretir.
 * Çalıştır: node scripts/gen-placeholders.mjs
 */
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const FRAMES = 30;
const W = 1920;
const H = 1080;
const FPS = 15;

const SCENES = [
  { id: "exterior", colorA: [6,  4,  2],   colorB: [80, 55, 20],  label: "exterior" },
  { id: "bar",      colorA: [10, 6,  2],   colorB: [60, 40, 10],  label: "bar" },
  { id: "dining",   colorA: [8,  5,  2],   colorB: [70, 50, 15],  label: "dining" },
  { id: "kitchen",  colorA: [4,  4,  4],   colorB: [90, 80, 50],  label: "kitchen" },
  { id: "private",  colorA: [8,  4,  2],   colorB: [50, 35, 10],  label: "private" },
];

function lerp(a, b, t) {
  return Math.round(a + (b - a) * t);
}

async function makeFrame(colorA, colorB, progress) {
  const data = Buffer.alloc(W * H * 3);
  const midR = lerp(colorA[0], colorB[0], progress);
  const midG = lerp(colorA[1], colorB[1], progress);
  const midB = lerp(colorA[2], colorB[2], progress);

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const diag = (x / W + y / H) / 2;
      const i = (y * W + x) * 3;
      data[i]     = Math.min(255, Math.round(midR * (0.4 + diag * 0.6)));
      data[i + 1] = Math.min(255, Math.round(midG * (0.4 + diag * 0.6)));
      data[i + 2] = Math.min(255, Math.round(midB * (0.4 + diag * 0.6)));
    }
  }

  return sharp(data, { raw: { width: W, height: H, channels: 3 } })
    .webp({ quality: 60 })
    .toBuffer();
}

async function main() {
  for (const scene of SCENES) {
    const dir = path.join("public", "sequences", "restaurant", scene.id);
    await mkdir(dir, { recursive: true });
    console.log(`▶ ${scene.id} — ${FRAMES} kare üretiliyor...`);

    for (let i = 1; i <= FRAMES; i++) {
      const n = String(i).padStart(4, "0");
      const progress = (i - 1) / (FRAMES - 1);
      const buf = await makeFrame(scene.colorA, scene.colorB, progress);
      await writeFile(path.join(dir, `frame_${n}.webp`), buf);
      process.stdout.write(`\r  ${i}/${FRAMES}`);
    }
    console.log();

    await writeFile(
      path.join(dir, "manifest.json"),
      JSON.stringify({ id: scene.id, fps: FPS, frames: FRAMES, dir: `/sequences/restaurant/${scene.id}`, pattern: "frame_%04d.webp" }, null, 2),
    );
    console.log(`✓ ${dir}`);
  }
  console.log("\nDone! 5 placeholder sequence üretildi.");
}

main().catch((e) => { console.error(e); process.exit(1); });
