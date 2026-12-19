import sharp from "sharp";
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("public/brand", { recursive: true });
const word =
  '<path fill-rule="evenodd" d="M0 0H6V24H0Z M32 7H25Q24 5 21 5Q15 5 15 12T21 19Q26 19 26 15H20V10H32V14Q32 24 21 24Q9 24 9 12T21 0Q30 0 32 7Z M33 0H54V5H46.5V24H40.5V5H33Z"/>';
const symbol =
  '<path d="M0 12 20 1 40 12 32 16.4 20 9.8 8 16.4ZM0 16 18 26V39L10 34.6V30.4L0 24.8ZM40 16V24.8L30 30.4V34.6L22 39V26Z M12 18.6 20 14.2 28 18.6 20 23Z"/>';
const shapes = {
  "concept-a": [
    48,
    32,
    '<path d="M0 0H7V32H0Z M10 7L17 0H48V7H38V32H31V7H19L17 9V23L19 25H22V19H20V13H29V32H17L10 25Z"/>',
  ],
  "concept-b": [
    40,
    40,
    '<path d="M6 21 17 6 34 18 21 34 6 21 34 18" stroke="currentColor" fill="none" stroke-width="3"/>' +
      [
        [6, 21],
        [17, 6],
        [34, 18],
        [21, 34],
      ]
        .map(([x, y]) => '<circle r="5" cx="' + x + '" cy="' + y + '"/>')
        .join(""),
  ],
  "concept-c": [40, 40, symbol],
  emblem: [40, 40, symbol],
  monogram: [54, 24, word],
  horizontal: [
    111,
    40,
    symbol + '<g transform="translate(49 6.4) scale(1.13)">' + word + "</g>",
  ],
  vertical: [
    54,
    73,
    '<g transform="translate(7)">' +
      symbol +
      '</g><g transform="translate(0 49)">' +
      word +
      "</g>",
  ],
};
for (const [name, [width, height, body]] of Object.entries(shapes)) {
  for (const [variant, color] of Object.entries({
    dark: "#fff",
    light: "#08090b",
    black: "#000",
    signal: "#397dff",
  })) {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      width +
      " " +
      height +
      '" width="' +
      width +
      '" height="' +
      height +
      '" fill="' +
      color +
      '" color="' +
      color +
      '">' +
      body +
      "</svg>";
    const base = "public/brand/" + name + "-" + variant;
    writeFileSync(base + ".svg", svg);
    await sharp(Buffer.from(svg), { density: 900 })
      .png()
      .toFile(base + ".png");
    if (name === "emblem" && variant === "signal")
      writeFileSync("src/app/icon.svg", svg);
  }
}
await sharp("public/images/orbit.webp")
  .resize(1200, 630)
  .composite([
    {
      input: Buffer.from(
        '<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><g fill="white" transform="translate(68 100) scale(3)">' +
          shapes.horizontal[2] +
          '</g><text x="68" y="320" fill="white" font-size="44" font-family="Arial">Inderdeep Global Technologies</text></svg>',
      ),
    },
  ])
  .jpeg()
  .toFile("public/brand/share.jpg");
