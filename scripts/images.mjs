import sharp from "sharp";
import { mkdirSync } from "node:fs";
mkdirSync("public/images", { recursive: true });
const [hero, industries, features] = process.argv.slice(2);
await sharp(hero).webp({ quality: 91 }).toFile("public/images/orbit.webp");
await sharp(hero)
  .resize(1000)
  .avif({ quality: 68 })
  .toFile("public/images/mobile.avif");
for (const [file, names, cols, rows] of [
  [industries, Array.from({ length: 12 }, (_, i) => "sector" + i), 3, 4],
  [features, ["compute", "silicon", "control", "bridge"], 2, 2],
]) {
  const { width: w, height: h } = await sharp(file).metadata();
  const width = Math.floor(w / cols),
    height = Math.floor(h / rows);
  for (const [i, name] of names.entries())
    await sharp(file)
      .extract({
        left: (i % cols) * width + 4,
        top: Math.floor(i / cols) * height + 4,
        width: width - 8,
        height: height - 8,
      })
      .webp({ quality: 90 })
      .toFile("public/images/" + name + ".webp");
}
