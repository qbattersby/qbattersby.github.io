// Bundles the 3D graphics (src/art) and copies the background script. Run: npm run art
import { buildSync } from 'esbuild'; import fs from 'node:fs'; import crypto from 'node:crypto';
buildSync({ entryPoints: ['src/art/index.js'], bundle: true, minify: true, format: 'iife', target: 'es2020', outfile: 'js/art.js' });
fs.copyFileSync('src/background.js', 'js/background.js');
const h = crypto.createHash('sha256').update(fs.readFileSync('js/art.js')).digest('hex').slice(0, 10);
fs.writeFileSync('js/art-loader.js', fs.readFileSync('js/art-loader.js', 'utf8').replace(/\?v=\w*'/, `?v=${h}'`));
