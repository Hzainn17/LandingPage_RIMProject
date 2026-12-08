import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const PORTFOLIO_ROOT = path.resolve(process.cwd(), "public", "portfolio");
const LOGO_PATH = path.resolve(
  process.cwd(),
  "public",
  "rim-projects-logo-light.png"
);
const EXIF_MARKER = "CV RIM PROJECTS";

function collectImages(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectImages(fullPath));
    } else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results.sort();
}

async function buildWatermarkLayers(width, height) {
  // Subtle borderless studio signature stamp at bottom-right (no center overlay)
  const cornerW = Math.max(72, Math.round(width * 0.056));
  const cornerLogoRaw = await sharp(LOGO_PATH)
    .resize({ width: cornerW })
    .ensureAlpha()
    .toBuffer();
  const cMeta = await sharp(cornerLogoRaw).metadata();

  // Blend logo softly (~36% white opacity) with an ultra-light shadow (~14%) for bright skies/surfaces
  const cornerAlpha = await sharp(cornerLogoRaw)
    .composite([
      {
        input: Buffer.from(
          `<svg width="${cMeta.width}" height="${cMeta.height}"><rect width="100%" height="100%" fill="black" fill-opacity="0.64"/></svg>`
        ),
        blend: "dest-out",
      },
    ])
    .png()
    .toBuffer();

  const cornerShadow = await sharp(cornerLogoRaw)
    .tint({ r: 16, g: 18, b: 17 })
    .blur(2)
    .composite([
      {
        input: Buffer.from(
          `<svg width="${cMeta.width}" height="${cMeta.height}"><rect width="100%" height="100%" fill="black" fill-opacity="0.86"/></svg>`
        ),
        blend: "dest-out",
      },
    ])
    .png()
    .toBuffer();

  const pad = Math.max(20, Math.round(Math.min(width, height) * 0.028));
  const fontSize = Math.max(8, Math.round(cornerW * 0.082));
  const gap = Math.max(3, Math.round(cornerW * 0.035));
  const stampW = Math.max(cMeta.width + 28, Math.round(fontSize * 15));
  const stampH = cMeta.height + gap + fontSize + 8;
  const textY = cMeta.height + gap + fontSize * 0.9;
  const logoLeft = Math.round((stampW - cMeta.width) / 2);

  const captionSvg = Buffer.from(`
    <svg width="${stampW}" height="${stampH}" xmlns="http://www.w3.org/2000/svg">
      <text x="${stampW / 2 + 0.8}" y="${textY + 0.8}" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-size="${fontSize}" font-weight="500" letter-spacing="0.8" fill="rgba(16,18,17,0.20)">© @rimprojects89_</text>
      <text x="${stampW / 2}" y="${textY}" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-size="${fontSize}" font-weight="500" letter-spacing="0.8" fill="rgba(255,255,255,0.42)">© @rimprojects89_</text>
    </svg>
  `);

  const cornerCombined = await sharp(captionSvg)
    .composite([
      { input: cornerShadow, top: 1, left: logoLeft + 1 },
      { input: cornerAlpha, top: 0, left: logoLeft },
    ])
    .png()
    .toBuffer();

  return [
    {
      input: cornerCombined,
      left: Math.max(8, width - stampW - pad),
      top: Math.max(8, height - stampH - pad),
    },
  ];
}

async function watermarkFile(filePath, force = false) {
  const originalMeta = await sharp(filePath).metadata();
  if (
    !force &&
    originalMeta.exif &&
    originalMeta.exif.includes(EXIF_MARKER)
  ) {
    return { status: "skipped", filePath };
  }

  // Respect EXIF orientation cleanly before measuring dimensions
  const rotatedBuf = await sharp(filePath).rotate().toBuffer();
  const rotatedMeta = await sharp(rotatedBuf).metadata();

  const maxEdge = 1800;
  let pipeline = sharp(rotatedBuf);
  if ((rotatedMeta.width ?? 0) > maxEdge || (rotatedMeta.height ?? 0) > maxEdge) {
    pipeline = pipeline.resize({
      width: maxEdge,
      height: maxEdge,
      fit: "inside",
      withoutEnlargement: true,
    });
  }

  const resizedBuf = await pipeline.toBuffer();
  const { width, height } = await sharp(resizedBuf).metadata();
  const layers = await buildWatermarkLayers(width, height);

  const ext = path.extname(filePath).toLowerCase();
  const tmpPath = `${filePath}.tmp`;

  let out = sharp(resizedBuf)
    .composite(layers)
    .withMetadata({
      exif: {
        IFD0: {
          Copyright: EXIF_MARKER,
          Artist: EXIF_MARKER,
        },
      },
    });

  if (ext === ".png") {
    out = out.png({ compressionLevel: 9 });
  } else if (ext === ".webp") {
    out = out.webp({ quality: 86 });
  } else {
    out = out.jpeg({ quality: 86, mozjpeg: true });
  }

  await out.toFile(tmpPath);
  fs.renameSync(tmpPath, filePath);
  return { status: "marked", filePath };
}

async function main() {
  if (!fs.existsSync(LOGO_PATH)) {
    throw new Error(`Logo watermark tidak ditemukan: ${LOGO_PATH}`);
  }
  const force = process.argv.includes("--force");
  const files = collectImages(PORTFOLIO_ROOT);
  let marked = 0;
  let skipped = 0;

  for (const file of files) {
    const res = await watermarkFile(file, force);
    const rel = path.relative(process.cwd(), file);
    if (res.status === "marked") {
      marked += 1;
      console.log(`✓ Watermarked: ${rel}`);
    } else {
      skipped += 1;
      console.log(`• Skipped (sudah berwatermark): ${rel}`);
    }
  }

  console.log(`\nSelesai: ${marked} diproses, ${skipped} dilewati.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
