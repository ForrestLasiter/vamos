'use strict';
// The course content files, in load order, read from the <script> tags in src/index.html
// (so a new levelsN.js / storiesN.js only has to be added there).
const fs = require('fs'); const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.html'), 'utf8');
const all = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]);
module.exports = {
  levels: all.filter((f) => /^levels\d*\.js$/.test(f)),
  stories: all.filter((f) => /^stories\d*\.js$/.test(f)),
  rules: all.filter((f) => f === 'rules.js'),
};
