import {readFileSync, writeFileSync} from 'node:fs';
const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8').trim();
const data = JSON.parse(read('data/dialogues.json'));
const parts = {
  css: read('app/style.css'),
  sketch: read('app/sketch.svg'),
  data: JSON.stringify(data).replaceAll('<', '\\u003c'),
  core: read('app/core.mjs').replace(/^export /gm, ''),
  ui: read('app/ui.js')
};
const html = read('app/page.html').replace(/@@(\w+)@@/g, (_, name) => {
  if (!Object.hasOwn(parts, name)) throw Error('Missing part ' + name);
  return parts[name];
});
writeFileSync(new URL('../docs/index.html', import.meta.url), html + '\n');
