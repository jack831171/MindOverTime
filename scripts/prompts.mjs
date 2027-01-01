// Stable order for traceability. Labelled metadata must stay outside the model input.
import {readFileSync} from 'node:fs';
import {getContext, paths, windows} from '../app/core.mjs';
const data = JSON.parse(readFileSync(new URL('../data/dialogues.json', import.meta.url)));
for (const {day} of data) {
  for (const path of Object.keys(paths)) {
    for (const window of Object.keys(windows)) {
      const {messages} = getContext(data, {day, path, window});
      const id = [String(day).padStart(2, '0'), path, window].join('-');
      console.log(JSON.stringify({id, day, path, window, messages}));
    }
  }
}
