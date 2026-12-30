// Writes smaller copies of every photo in src/assets/img and records the real sizes in src/data/photo-sizes.json.
import sharp from "sharp";
import { readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL("../src/assets/img/", import.meta.url));
const files = (await readdir(dir)).filter((f) => f.endsWith(".webp") && !/-(640|1280)\.webp$/.test(f)).sort();
const sizes = {};
for (const file of files) {
  const name = file.replace(".webp", "");
  const { width, height } = await sharp(dir + file).metadata();
  sizes[name] = [width, height];
  for (const step of [640, 1280]) {
    // A copy only pays off when it is clearly smaller than the original.
    if (width >= step * 1.5) await sharp(dir + file).resize({ width: step }).webp({ quality: 76 }).toFile(`${dir}${name}-${step}.webp`);
  }
}
await writeFile(fileURLToPath(new URL("../src/data/photo-sizes.json", import.meta.url)), JSON.stringify(sizes, null, 2) + "\n");
console.log(`${files.length} photos`);
