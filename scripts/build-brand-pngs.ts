/**
 * Renders PNG versions of the SVG logo masters in public/brand/ into
 * public/brand/png/, at the sizes listed in lib/brandKit.ts.
 *
 *   npx tsx scripts/build-brand-pngs.ts
 */
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import {
  AVATAR_SIZES,
  LOGO_FAMILIES,
  avatarPngPath,
  logoPngPath,
  logoSvgPath,
} from "../lib/brandKit";

const publicDir = path.join(process.cwd(), "public");
const fromPublic = (p: string) => path.join(publicDir, p.replace(/^\//, ""));

/** Rasterize the SVG at about twice the target width, then downscale, so edges stay crisp. */
async function densityFor(svg: Buffer, targetWidth: number) {
  const { width = 1000 } = await sharp(svg).metadata();
  return Math.max(1, Math.min(2400, (72 * targetWidth) / width));
}

async function main() {
  await mkdir(fromPublic("/brand/png"), { recursive: true });
  let count = 0;

  for (const family of LOGO_FAMILIES) {
    for (const { variant } of family.variants) {
      const svg = await readFile(fromPublic(logoSvgPath(family.kind, variant)));
      for (const size of family.pngSizes) {
        await sharp(svg, { density: await densityFor(svg, size * 2) })
          .resize({ width: size, height: family.kind === "icon" ? size : undefined, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
          .png({ compressionLevel: 9 })
          .toFile(fromPublic(logoPngPath(family.kind, variant, size)));
        count++;
      }
    }
  }

  const iconSvg = await readFile(fromPublic(logoSvgPath("icon", "color")));
  for (const size of AVATAR_SIZES) {
    const inner = Math.round(size * 0.8);
    const icon = await sharp(iconSvg, { density: await densityFor(iconSvg, inner * 2) }).resize(inner, inner).png().toBuffer();
    await sharp({ create: { width: size, height: size, channels: 4, background: "#FFFFFF" } })
      .composite([{ input: icon, gravity: "center" }])
      .png({ compressionLevel: 9 })
      .toFile(fromPublic(avatarPngPath(size)));
    count++;
  }

  console.log(`Wrote ${count} PNGs to public/brand/png/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
