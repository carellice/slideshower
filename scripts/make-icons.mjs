// Genera tutte le icone (macOS .icns, Windows .ico, Android adaptive, logo in-app)
// a partire da un unico disegno vettoriale.  Uso: npm run icons
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => join(root, ...p);

// Marchio D con una pila di diapositive e il tasto di riproduzione.
const glyph = (scale = 1) => `
  <g transform="translate(50 50) scale(${scale}) translate(-50 -50)" fill="#fff">
    <path fill-rule="evenodd" d="M27 17 H48 A33 33 0 0 1 48 83 H27 Q21 83 21 77 V23 Q21 17 27 17 Z
      M40 32 H57 A1.8 1.8 0 0 1 57 35.6 H40 A1.8 1.8 0 0 1 40 32 Z
      M36 38 H61 A1.8 1.8 0 0 1 61 41.6 H36 A1.8 1.8 0 0 1 36 38 Z
      M35 44 H62 Q66 44 66 48 V63 Q66 67 62 67 H35 Q31 67 31 63 V48 Q31 44 35 44 Z
      M45 49 L56 55.5 L45 62 Z"/>
  </g>`;
const svg = body => `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 100 100">
  <defs><linearGradient id="bg" x2="0" y2="1">
    <stop stop-color="#b66cea"/><stop offset=".58" stop-color="#a342e2"/><stop offset="1" stop-color="#6c2c98"/>
  </linearGradient></defs>${body}</svg>`;
const plate = (radius = 0) => `<rect width="100" height="100" rx="${radius}" fill="url(#bg)"/>`;
const variants = {
  mac: svg(`<g transform="translate(9 9) scale(.82)">${plate(22)}${glyph(.94)}</g>`),
  tile: svg(plate(22) + glyph(.94)),
  catalog: svg(plate() + glyph(.94)),
  androidBg: svg(plate()),
  androidFg: svg(glyph(.707)),
  androidRound: svg(plate(50) + glyph(.88)),
};

const png = (name, size) => sharp(Buffer.from(variants[name]), { density: 72 }).resize(size, size).png().toBuffer();
const save = async (file, name, size) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, await png(name, size));
};

// --- sorgenti vettoriali + PNG principali
mkdirSync(out('build'), { recursive: true });
writeFileSync(out('build', 'icon.svg'), variants.tile);
writeFileSync(out('app', 'assets', 'logo.svg'), variants.tile);
await save(out('docs', 'icon.png'), 'catalog', 512);
await save(out('build', 'icon.png'), 'mac', 1024);
await save(out('app', 'assets', 'icon-256.png'), 'tile', 256);

// --- macOS .icns
if (process.platform === 'darwin') {
  const set = out('build', 'icon.iconset');
  rmSync(set, { recursive: true, force: true });
  for (const s of [16, 32, 128, 256, 512]) {
    await save(join(set, `icon_${s}x${s}.png`), 'mac', s);
    await save(join(set, `icon_${s}x${s}@2x.png`), 'mac', s * 2);
  }
  execFileSync('iconutil', ['-c', 'icns', set, '-o', out('build', 'icon.icns')]);
  rmSync(set, { recursive: true, force: true });
}

// --- Windows .ico (PNG incapsulati)
{
  const sizes = [16, 24, 32, 48, 64, 128, 256];
  const imgs = await Promise.all(sizes.map((s) => png('tile', s)));
  const head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
  let offset = head.length;
  sizes.forEach((s, i) => {
    const o = 6 + 16 * i;
    head.writeUInt8(s === 256 ? 0 : s, o); head.writeUInt8(s === 256 ? 0 : s, o + 1);
    head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(imgs[i].length, o + 8); head.writeUInt32LE(offset, o + 12);
    offset += imgs[i].length;
  });
  writeFileSync(out('build', 'icon.ico'), Buffer.concat([head, ...imgs]));
}

// --- Android (solo se il progetto nativo esiste)
const res = out('android', 'app', 'src', 'main', 'res');
if (existsSync(res)) {
  const dens = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
  for (const [d, k] of Object.entries(dens)) {
    const dir = join(res, `mipmap-${d}`);
    await save(join(dir, 'ic_launcher.png'), 'tile', 48 * k);
    await save(join(dir, 'ic_launcher_round.png'), 'androidRound', 48 * k);
    await save(join(dir, 'ic_launcher_foreground.png'), 'androidFg', 108 * k);
    await save(join(dir, 'ic_launcher_background.png'), 'androidBg', 108 * k);
  }
  const adaptive = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@mipmap/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
    <monochrome android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
`;
  mkdirSync(join(res, 'mipmap-anydpi-v26'), { recursive: true });
  writeFileSync(join(res, 'mipmap-anydpi-v26', 'ic_launcher.xml'), adaptive);
  writeFileSync(join(res, 'mipmap-anydpi-v26', 'ic_launcher_round.xml'), adaptive);
  await save(out('build', 'play-store-512.png'), 'androidRound', 512);
}

console.log('Icone generate.');
