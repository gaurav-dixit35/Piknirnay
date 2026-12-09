import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const directory = path.resolve('public/images');
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  for (const size of [192, 512]) {
    const source = await fs.readFile(path.join(directory, `piknirnay-${size}.svg`), 'utf8');
    const base64 = await page.evaluate(async svg => {
      const image = new Image();
      image.src = `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      canvas.getContext('2d')?.drawImage(image, 0, 0);
      const dataUrl = canvas.toDataURL('image/png');
      return dataUrl.slice(dataUrl.indexOf(',') + 1);
    }, source);
    await fs.writeFile(path.join(directory, `piknirnay-${size}.png`), Buffer.from(base64, 'base64'));
  }
} finally {
  await browser.close();
}
