// Build dist/video-lock-<version>.zip with node:zlib only.
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { deflateRawSync, crc32 } from 'node:zlib';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(join(root, 'manifest.json'), 'utf8'));

// Skip hidden files and editor leftovers.
const skip = (name) => name.startsWith('.') || name.endsWith('~') || name.endsWith('.swp');

// Collect files below dir, as forward-slash paths relative to root.
function walk(dir) {
  const out = [];
  for (const name of readdirSync(join(root, dir)).sort()) {
    if (skip(name)) continue;
    const rel = `${dir}/${name}`;
    if (statSync(join(root, rel)).isDirectory()) out.push(...walk(rel));
    else out.push(rel);
  }
  return out;
}

const files = [
  'manifest.json',
  'LICENSE',
  ...walk('src'),
  ...walk('popup'),
  ...walk('_locales'),
  ...readdirSync(join(root, 'icons')).filter((n) => n.endsWith('.png') && !skip(n)).sort().map((n) => `icons/${n}`),
];

const now = new Date();
const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();

const locals = [];
const centrals = [];
let offset = 0;

for (const rel of files) {
  const data = readFileSync(join(root, rel));
  const name = Buffer.from(rel, 'utf8');
  const comp = deflateRawSync(data);
  const crc = crc32(data);

  const lh = Buffer.alloc(30);
  lh.writeUInt32LE(0x04034b50, 0);
  lh.writeUInt16LE(20, 4); // version needed
  lh.writeUInt16LE(0x0800, 6); // UTF-8 names
  lh.writeUInt16LE(8, 8); // deflate
  lh.writeUInt16LE(dosTime, 10);
  lh.writeUInt16LE(dosDate, 12);
  lh.writeUInt32LE(crc, 14);
  lh.writeUInt32LE(comp.length, 18);
  lh.writeUInt32LE(data.length, 22);
  lh.writeUInt16LE(name.length, 26);
  lh.writeUInt16LE(0, 28);
  locals.push(lh, name, comp);

  const ch = Buffer.alloc(46);
  ch.writeUInt32LE(0x02014b50, 0);
  ch.writeUInt16LE(0x0314, 4); // made by Unix (3), spec 2.0 (20)
  ch.writeUInt16LE(20, 6); // version needed
  ch.writeUInt16LE(0x0800, 8);
  ch.writeUInt16LE(8, 10);
  ch.writeUInt16LE(dosTime, 12);
  ch.writeUInt16LE(dosDate, 14);
  ch.writeUInt32LE(crc, 16);
  ch.writeUInt32LE(comp.length, 20);
  ch.writeUInt32LE(data.length, 24);
  ch.writeUInt16LE(name.length, 28);
  ch.writeUInt32LE((0o100644 << 16) >>> 0, 38); // unix mode in external attrs
  ch.writeUInt32LE(offset, 42);
  centrals.push(ch, name);

  offset += lh.length + name.length + comp.length;
}

const centralSize = centrals.reduce((n, b) => n + b.length, 0);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0);
end.writeUInt16LE(files.length, 8);
end.writeUInt16LE(files.length, 10);
end.writeUInt32LE(centralSize, 12);
end.writeUInt32LE(offset, 16);

mkdirSync(join(root, 'dist'), { recursive: true });
const outPath = join(root, 'dist', `video-lock-${manifest.version}.zip`);
writeFileSync(outPath, Buffer.concat([...locals, ...centrals, end]));

console.log(outPath);
for (const rel of files) console.log(`  ${rel}`);
