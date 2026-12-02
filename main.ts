import { mkdirSync, writeFileSync } from 'node:fs';

const entry = "Tell my replacement 'just one more video' is how you say 'do not resuscitate.'";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
console.log(entry);
console.log(`Character count: ${entry.length}`);
