/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");

async function main() {
  const root = path.resolve(__dirname, "..");
  const mark = await fs.readFile(path.join(root, "public/images/asad-mark.svg"), "utf8");
  const inset = mark.replace("<svg ", '<svg x="67" y="102" width="378" height="308" ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><circle cx="256" cy="256" r="256" fill="white"/>${inset}</svg>`;
  await fs.writeFile(path.join(root, "src/app/icon.svg"), svg);
  await fs.mkdir(path.join(root, "public/images/branding"), { recursive: true });
  for (const size of [192, 512]) {
    await sharp(Buffer.from(svg)).resize(size, size).png().toFile(path.join(root, `public/images/branding/icon-${size}.png`));
  }
  await sharp(Buffer.from(svg)).resize(180, 180).png().toFile(path.join(root, "src/app/apple-icon.png"));
  const sizes = [16, 32, 48];
  const images = await Promise.all(sizes.map(size => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer()));
  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  images.forEach((buffer, i) => {
    const entry = 6 + i * 16;
    header[entry] = header[entry + 1] = sizes[i];
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(buffer.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += buffer.length;
  });
  await fs.writeFile(path.join(root, "src/app/favicon.ico"), Buffer.concat([header, ...images]));
}

main().catch(error => { console.error(error); process.exitCode = 1; });
