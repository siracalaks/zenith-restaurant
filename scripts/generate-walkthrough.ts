/**
 * Zenith Restaurant — M2 asset pipeline
 * fal.ai ile restoran walkthrough video segmentleri üretir, WebP kare dizisine dönüştürür.
 *
 * Draft (ucuz, 480p): $env:DRAFT='1'; npx tsx scripts/generate-walkthrough.ts
 * Final (1080p):       npx tsx scripts/generate-walkthrough.ts
 *
 * Gereksinim: ffmpeg PATH'de olmalı
 */

import { fal } from "@fal-ai/client";
import { execFile } from "node:child_process";
import { mkdir, writeFile, readdir, readFile } from "node:fs/promises";
import { promisify } from "node:util";
import path from "node:path";

const run = promisify(execFile);

async function loadEnv() {
  try {
    const raw = await readFile(".env.local", "utf8");
    for (const line of raw.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const k = trimmed.slice(0, eq).trim();
      const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
      if (k && !process.env[k]) process.env[k] = v;
    }
  } catch {
    // .env.local yok — ortam değişkenlerini kullan
  }
}

async function preflight() {
  await loadEnv();
  if (!process.env.FAL_KEY) {
    console.error("❌ FAL_KEY bulunamadı.\n   .env.local dosyasına ekleyin: FAL_KEY=fal_xxx...");
    process.exit(1);
  }
  try {
    await run("ffmpeg", ["-version"]);
  } catch {
    console.error("❌ ffmpeg bulunamadı.\n   Windows: https://ffmpeg.org/download.html → bin klasörünü PATH'e ekleyin");
    process.exit(1);
  }
}

const DRAFT = process.env.DRAFT === "1";
const IMG_MODEL = "fal-ai/nano-banana-pro";
const VID_MODEL = DRAFT
  ? "bytedance/seedance-2.0/fast/image-to-video"
  : "bytedance/seedance-2.0/image-to-video";
const RES = DRAFT ? "480p" : "1080p";
const DURATION = DRAFT ? "6" : "10";
const FPS = 15;

const SEGMENTS = [
  {
    id: "exterior",
    start:
      "Photorealistic exterior of an upscale modern German restaurant at night, warm amber light spilling from large windows onto a rain-slicked cobblestone street, elegant facade with subtle brass signage, a welcoming canopy, cinematic, shallow depth of field",
    end:
      "Photorealistic entry hall of the same restaurant seen from just inside the front door, warm amber lighting, polished dark marble floor, a brass host stand with fresh white flowers, coat rack to the side, intimate and luxurious",
    motion:
      "Single continuous steadicam: camera glides from the wet cobblestone street up to the restaurant entrance and smoothly through the door into the warm entry hall, steady gimbal, no cuts, stable horizon, slow elegant pace",
  },
  {
    id: "bar",
    end:
      "Photorealistic intimate bar area of the same restaurant, dark walnut counter, amber-backlit shelves of premium spirits, brass fixtures, a skilled bartender in white jacket arranging glassware, soft warm candlelight, moody and sophisticated",
    motion:
      "Single continuous dolly from the entry hall into a sophisticated bar area, camera glides past the host stand and reveals the backlit bar counter, slow and elegant, steady gimbal, no cuts",
  },
  {
    id: "dining",
    end:
      "Photorealistic main dining room of the same restaurant, white linen tablecloths, soft candlelight on every table, elegantly dressed guests dining, dark walls with subtle contemporary art, large arched windows with city lights beyond, warm and full of life",
    motion:
      "Single continuous camera glide from the bar area through an archway into the main dining room, slowly revealing 64 seats of elegant dining, pulling back to show the full room depth, steady gimbal, no cuts",
  },
  {
    id: "kitchen",
    end:
      "Photorealistic open kitchen of the same restaurant seen through a large glass pass window, gleaming stainless steel surfaces, a brigade of 4 chefs in action, one tossing a pan with visible flames, theatrical white and warm overhead lighting, beautiful chaos",
    motion:
      "Single continuous camera track from the edge of the dining room toward a large glass pass window, pushing through to reveal the open kitchen in full cinematic action, the heat and energy palpable, steady gimbal, no cuts",
  },
  {
    id: "private",
    end:
      "Photorealistic intimate private dining room of the same restaurant, dark oak paneling, a single large round table set for 8 with crisp linen and crystal, dramatic brass pendant light overhead, a sommelier discreetly pouring wine, a finished dessert course on a marble sideboard",
    motion:
      "Single continuous camera move from the busy kitchen area down a quiet candlelit corridor into an intimate private dining room, slowly revealing the beautifully set table and the room's quiet luxury, steady gimbal, no cuts",
  },
];

async function genImage(prompt: string): Promise<string> {
  console.log("    📸 Görsel üretiliyor...");
  const r: any = await fal.subscribe(IMG_MODEL, { input: { prompt, aspect_ratio: "16:9" } });
  return r.data.images[0].url;
}

async function genVideo(startUrl: string, endUrl: string, motion: string): Promise<string> {
  console.log(`    🎬 Video üretiliyor (${DRAFT ? "draft/480p" : "final/1080p"}, ${DURATION}sn)...`);
  const r: any = await fal.subscribe(VID_MODEL, {
    input: { image_url: startUrl, end_image_url: endUrl, prompt: motion, resolution: RES, duration: DURATION, generate_audio: false },
    logs: true,
    onQueueUpdate: (u: any) => {
      if (u.status === "IN_QUEUE") process.stdout.write("\r    ⏳ Kuyrukta bekliyor...  ");
      if (u.status === "IN_PROGRESS") {
        const msg = u.logs?.slice(-1)[0]?.message ?? "";
        process.stdout.write(`\r    ⚙  ${msg.slice(0, 60).padEnd(62)}`);
      }
    },
  });
  process.stdout.write("\n");
  return r.data.video.url;
}

async function download(url: string, dest: string) {
  console.log(`    ⬇  İndiriliyor → ${path.basename(dest)}`);
  await writeFile(dest, Buffer.from(await (await fetch(url)).arrayBuffer()));
}

async function toFrames(mp4: string, dir: string) {
  console.log(`    🎞  WebP kare dizisine çevriliyor (${FPS} fps)...`);
  await run("ffmpeg", ["-y", "-i", mp4, "-vf", `fps=${FPS}`, "-c:v", "libwebp", "-quality", "80", "-compression_level", "6", path.join(dir, "frame_%04d.webp")]);
}

async function main() {
  await preflight();
  fal.config({ credentials: process.env.FAL_KEY });

  console.log(DRAFT ? "\n⚙  DRAFT modu (fast/480p)" : "\n✨ FINAL modu (standard/1080p)");
  console.log(`Modeller: ${IMG_MODEL} + ${VID_MODEL}\n`);

  let prevEndUrl: string | null = null;

  for (const s of SEGMENTS as any[]) {
    const dir = path.join("public", "sequences", "restaurant", s.id);
    await mkdir(dir, { recursive: true });
    console.log(`▶ ${s.id}`);

    const startUrl = prevEndUrl ?? (await genImage(s.start));
    const endUrl = await genImage(s.end);
    const videoUrl = await genVideo(startUrl, endUrl, s.motion);

    const mp4 = path.join(dir, "src.mp4");
    await download(videoUrl, mp4);
    await toFrames(mp4, dir);

    const frames = (await readdir(dir)).filter((f) => f.endsWith(".webp")).sort();
    await writeFile(
      path.join(dir, "manifest.json"),
      JSON.stringify({ id: s.id, fps: FPS, frames: frames.length, dir: `/sequences/restaurant/${s.id}`, pattern: "frame_%04d.webp" }, null, 2),
    );

    console.log(`✓ ${frames.length} kare → ${dir}\n`);
    prevEndUrl = endUrl;
  }

  console.log("🏁 Tüm segmentler tamamlandı!");
}

main().catch((e) => {
  console.error("\n❌ Hata:", e?.message ?? e);
  process.exit(1);
});
