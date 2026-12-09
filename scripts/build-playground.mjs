import { cp, mkdir, rm } from 'node:fs/promises';

const output = new URL('../playground/dist/', import.meta.url);

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.js', 'examples.js']) {
  await cp(new URL(`../playground/${file}`, import.meta.url), new URL(`./${file}`, output));
}
await cp(new URL('../lib/audit.js', import.meta.url), new URL('./audit.js', output));
console.log('Built playground/dist');
