#!/usr/bin/env node
// Builds a single self-contained index.html by embedding both data files into the template.
// Usage: node build.js
const fs = require('fs');
const path = require('path');

const root = __dirname;
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
// Minify JSON and escape "<" so the data can never close the <script> tag it lives in.
const embed = p => JSON.stringify(JSON.parse(read(p))).replace(/</g, '\\u003c');

const en = JSON.parse(read('data/styles.en.json'));
const pt = JSON.parse(read('data/styles.pt-BR.json'));
const missing = en.map(s => s.number).filter(n => !pt[n]);
if (missing.length) console.warn(`Warning: no Portuguese text for ${missing.join(', ')} (English fallback).`);

const html = read('src/template.html')
  .replace('__DATA_EN__', () => embed('data/styles.en.json'))
  .replace('__DATA_PT__', () => embed('data/styles.pt-BR.json'))
  .replace('__DATA_RECIPES__', () => embed('data/recipes.json'))
  .replace('__DATA_REFS__', () => embed('data/references.json'));

fs.writeFileSync(path.join(root, 'index.html'), html);
console.log(`index.html written: ${en.length} styles, ${(html.length / 1024).toFixed(0)} KB`);
