// Copies the web app from the repo root into www/ so it's bundled inside the iPhone app.
// The app then runs fully offline; only the weather needs a connection.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const WWW = path.join(__dirname, '..', 'www');
const FILES = ['index.html', 'items.js', 'style.js', 'manifest.webmanifest'];
const DIRS = ['icons', 'images'];

fs.rmSync(WWW, { recursive: true, force: true });
fs.mkdirSync(WWW, { recursive: true });
for (const f of FILES) fs.copyFileSync(path.join(ROOT, f), path.join(WWW, f));
for (const d of DIRS) fs.cpSync(path.join(ROOT, d), path.join(WWW, d), {
  recursive: true,
  filter: src => !src.includes(`${path.sep}originals`),   // skip the uncropped originals
});
console.log('Copied the web app into ios-app/www');
