// Makes the project pictures at two sizes. Run after adding a project: node tools/images.mjs
import fs from 'node:fs'; import { createRequire } from 'node:module'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..') + '/', require = createRequire(import.meta.url);
let sharp; try { sharp = require('sharp'); } catch { sharp = require(process.env.SHARP); }
const src = JSON.parse(fs.readFileSync(R + 'tools/pictures.json'));
fs.mkdirSync(R + 'img/projects', { recursive: true });
await Promise.all(Object.entries(src).map(async ([id, f]) => { for (const w of [600, 1200]) await sharp(R + f).resize(w, Math.round(w * .5625), { fit: 'cover', position: 'top' }).webp({ quality: 78 }).toFile(`${R}img/projects/${id}-${w}.webp`); }));
