import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const publicDir = path.resolve("public");
const files = await readdir(publicDir);
const productImages = files.filter((file) => /^produto-.*\.png$/.test(file));

await Promise.all(
  productImages.map(async (file) => {
    const source = path.join(publicDir, file);
    const destination = path.join(publicDir, file.replace(/\.png$/, ".webp"));

    await sharp(source)
      .resize({ width: 800, height: 800, fit: "cover", withoutEnlargement: true })
      .webp({ quality: 76, effort: 6, smartSubsample: true })
      .toFile(destination);
  }),
);

await sharp(path.join(publicDir, "tucanos-hero.png"))
  .resize({ width: 1600, withoutEnlargement: true })
  .webp({ quality: 78, effort: 6, smartSubsample: true })
  .toFile(path.join(publicDir, "tucanos-hero.webp"));

await sharp(path.join(publicDir, "logo-tucanos-acai.png"))
  .resize({ width: 320, height: 320, fit: "contain", withoutEnlargement: true })
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toFile(path.join(publicDir, "logo-tucanos-acai-small.png"));

console.log(`Optimized ${productImages.length} product images, hero, and logo.`);
