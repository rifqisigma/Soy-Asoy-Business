#!/usr/bin/env node
/**
 * Pipeline konversi video putar produk -> rangkaian frame WebP teroptimasi.
 *
 * Contoh penggunaan:
 *   npm run frames
 *   npm run frames -- --frames 90 --desktop-width 1280 --mobile-width 720 --bg transparent
 *   npm run frames -- --bg "#F5EEDF" --desktop-quality 82 --mobile-quality 75
 */

import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import ffmpegStatic from 'ffmpeg-static';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const VARIANTS = [
  { id: 'bottle-1l', input: path.join(ROOT_DIR, 'raw', 'bottle-1l.mp4') },
  { id: 'jerrycan-5l', input: path.join(ROOT_DIR, 'raw', 'jerrycan-5l.mp4') },
];

function parseArgs(argv) {
  const opts = {
    frames: 90,
    desktopWidth: 1280,
    mobileWidth: 720,
    desktopQuality: 80,
    mobileQuality: 75,
    bg: 'transparent', // 'transparent' | '#F5EEDF' | 'cream'
    variant: 'all',
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const next = argv[i + 1];
    if (arg === '--frames' && next) {
      opts.frames = Math.max(10, Number.parseInt(next, 10) || 90);
      i += 1;
    } else if (arg === '--desktop-width' && next) {
      opts.desktopWidth = Math.max(320, Number.parseInt(next, 10) || 1280);
      i += 1;
    } else if (arg === '--mobile-width' && next) {
      opts.mobileWidth = Math.max(240, Number.parseInt(next, 10) || 720);
      i += 1;
    } else if (arg === '--desktop-quality' && next) {
      opts.desktopQuality = Math.min(100, Math.max(30, Number.parseInt(next, 10) || 80));
      i += 1;
    } else if (arg === '--mobile-quality' && next) {
      opts.mobileQuality = Math.min(100, Math.max(30, Number.parseInt(next, 10) || 75));
      i += 1;
    } else if (arg === '--bg' && next) {
      opts.bg = next;
      i += 1;
    } else if (arg === '--variant' && next) {
      opts.variant = next;
      i += 1;
    }
  }

  return opts;
}

function resolveFfmpegBin() {
  // Cek ffmpeg sistem terlebih dahulu, fallback ke ffmpeg-static
  const probe = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' });
  if (probe.status === 0) return 'ffmpeg';
  if (ffmpegStatic) return ffmpegStatic;
  throw new Error('FFmpeg tidak ditemukan di sistem maupun ffmpeg-static.');
}

function parseBackground(bgArg) {
  const normalized = String(bgArg).trim().toLowerCase();
  if (normalized === 'transparent' || normalized === 'none') {
    return { r: 0, g: 0, b: 0, alpha: 0 };
  }
  if (normalized === 'cream' || normalized === '#f5eedf') {
    return { r: 245, g: 238, b: 223, alpha: 1 };
  }
  const hex = normalized.replace('#', '');
  if (/^[0-9a-f]{6}$/i.test(hex)) {
    return {
      r: Number.parseInt(hex.slice(0, 2), 16),
      g: Number.parseInt(hex.slice(2, 4), 16),
      b: Number.parseInt(hex.slice(4, 6), 16),
      alpha: 1,
    };
  }
  return { r: 0, g: 0, b: 0, alpha: 0 };
}

function getVideoDurationSeconds(ffmpegBin, inputPath) {
  return new Promise((resolve, reject) => {
    const proc = spawn(ffmpegBin, ['-i', inputPath], { stdio: ['ignore', 'pipe', 'pipe'] });
    let stderr = '';
    proc.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
    });
    proc.on('close', () => {
      const match = stderr.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
      if (!match) {
        reject(new Error(`Gagal membaca durasi video: ${inputPath}`));
        return;
      }
      const hours = Number.parseFloat(match[1]);
      const mins = Number.parseFloat(match[2]);
      const secs = Number.parseFloat(match[3]);
      resolve(hours * 3600 + mins * 60 + secs);
    });
  });
}

function extractRawFrames(ffmpegBin, inputPath, tempDir, frameCount, durationSec) {
  return new Promise((resolve, reject) => {
    const fps = frameCount / Math.max(durationSec, 0.1);
    const outPattern = path.join(tempDir, 'raw_%04d.png');
    const args = [
      '-y',
      '-i',
      inputPath,
      '-vf',
      `fps=${fps.toFixed(6)}`,
      '-frames:v',
      String(frameCount),
      outPattern,
    ];

    const proc = spawn(ffmpegBin, args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let errLog = '';
    proc.stderr.on('data', (chunk) => {
      errLog += chunk.toString();
    });
    proc.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`FFmpeg gagal (kode ${code}): ${errLog.slice(-400)}`));
    });
  });
}

async function processVariant(variant, opts, ffmpegBin) {
  try {
    await fs.access(variant.input);
  } catch {
    console.log(
      `[LEWATI] ${variant.id}: file video tidak ditemukan di ${path.relative(ROOT_DIR, variant.input)}`
    );
    return false;
  }

  console.log(`\n[PROSES] ${variant.id} -> membaca durasi video...`);
  const duration = await getVideoDurationSeconds(ffmpegBin, variant.input);
  console.log(`[INFO] Durasi: ${duration.toFixed(2)} detik, target ${opts.frames} frame`);

  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), `soy-asoy-${variant.id}-`));
  const outBase = path.join(ROOT_DIR, 'public', 'frames', variant.id);
  const desktopDir = path.join(outBase, 'desktop');
  const mobileDir = path.join(outBase, 'mobile');

  await fs.mkdir(desktopDir, { recursive: true });
  await fs.mkdir(mobileDir, { recursive: true });

  try {
    await extractRawFrames(ffmpegBin, variant.input, tempDir, opts.frames, duration);
    const files = (await fs.readdir(tempDir))
      .filter((f) => f.endsWith('.png'))
      .sort();

    if (files.length === 0) {
      throw new Error('Tidak ada frame yang berhasil diekstrak.');
    }

    const bgColor = parseBackground(opts.bg);
    const trimmedBuffers = [];
    let maxW = 1;
    let maxH = 1;

    // Tahap 1: Trim ruang kosong setiap frame dan cari bounding box terbesar agar skala konsisten
    for (const file of files) {
      const fullPath = path.join(tempDir, file);
      let trimmed;
      try {
        trimmed = await sharp(fullPath)
          .ensureAlpha()
          .trim({ threshold: 18 })
          .toBuffer({ resolveWithObject: true });
      } catch {
        trimmed = await sharp(fullPath)
          .ensureAlpha()
          .toBuffer({ resolveWithObject: true });
      }
      trimmedBuffers.push(trimmed);
      if (trimmed.info.width > maxW) maxW = trimmed.info.width;
      if (trimmed.info.height > maxH) maxH = trimmed.info.height;
    }

    const maxDim = Math.max(maxW, maxH);
    const writeSet = async (targetDir, canvasSize, quality) => {
      const innerMax = Math.round(canvasSize * 0.86);
      const uniformScale = innerMax / maxDim;

      for (let idx = 0; idx < trimmedBuffers.length; idx += 1) {
        const { data, info } = trimmedBuffers[idx];
        const scaledW = Math.max(1, Math.round(info.width * uniformScale));
        const scaledH = Math.max(1, Math.round(info.height * uniformScale));

        const resizedProduct = await sharp(data)
          .resize(scaledW, scaledH, { fit: 'inside' })
          .toBuffer();

        const frameName = `frame_${String(idx + 1).padStart(4, '0')}.webp`;
        await sharp({
          create: {
            width: canvasSize,
            height: canvasSize,
            channels: 4,
            background: bgColor,
          },
        })
          .composite([{ input: resizedProduct, gravity: 'center' }])
          .webp({ quality, alphaQuality: 90 })
          .toFile(path.join(targetDir, frameName));
      }
    };

    console.log(`[RENDER] Menulis ${files.length} frame desktop (${opts.desktopWidth}px)...`);
    await writeSet(desktopDir, opts.desktopWidth, opts.desktopQuality);

    console.log(`[RENDER] Menulis ${files.length} frame mobile (${opts.mobileWidth}px)...`);
    await writeSet(mobileDir, opts.mobileWidth, opts.mobileQuality);

    const meta = {
      variant: variant.id,
      frameCount: files.length,
      bg: opts.bg,
      desktop: {
        width: opts.desktopWidth,
        height: opts.desktopWidth,
        quality: opts.desktopQuality,
      },
      mobile: {
        width: opts.mobileWidth,
        height: opts.mobileWidth,
        quality: opts.mobileQuality,
      },
    };

    await fs.writeFile(path.join(outBase, 'meta.json'), JSON.stringify(meta, null, 2));
    console.log(`[SELESAI] ${variant.id}: ${files.length} frame + meta.json tersimpan.`);
    return true;
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true });
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const ffmpegBin = resolveFfmpegBin();

  const targets =
    opts.variant === 'all'
      ? VARIANTS
      : VARIANTS.filter((v) => v.id === opts.variant);

  if (targets.length === 0) {
    console.error(`Varian "${opts.variant}" tidak dikenal. Gunakan: bottle-1l | jerrycan-5l | all`);
    process.exit(1);
  }

  let processedCount = 0;
  for (const variant of targets) {
    const ok = await processVariant(variant, opts, ffmpegBin);
    if (ok) processedCount += 1;
  }

  if (processedCount === 0) {
    console.log(
      '\nTidak ada video ditemukan di folder raw/. Letakkan raw/bottle-1l.mp4 dan/atau raw/jerrycan-5l.mp4 lalu jalankan kembali `npm run frames`.'
    );
  }
}

main().catch((err) => {
  console.error('[ERROR]', err.message || err);
  process.exit(1);
});
