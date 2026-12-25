// Gera public/capa/*.webp (480 e 800 px) a partir da capa 2027. Rodar: npm run cover
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const here = dirname(fileURLToPath(import.meta.url));
for (const lang of ['pt', 'en']) {
  for (const w of [480, 800]) {
    const out = join(here, `../public/capa/capa-2027-${lang}-${w}.webp`);
    const info = await sharp(join(here, `../../../capa/2027/capa-2027-${lang}-original.png`)).resize({ width: w }).webp({ quality: 80 }).toFile(out);
    console.log(`${out} ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
  }
}
