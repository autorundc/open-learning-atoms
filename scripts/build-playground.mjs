import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';

const output = new URL('../playground/dist/', import.meta.url);

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of ['index.html', 'styles.css', 'examples.js']) {
  await cp(new URL(`../playground/${file}`, import.meta.url), new URL(`./${file}`, output));
}
const app = await readFile(new URL('../playground/app.js', import.meta.url), 'utf8');
await writeFile(new URL('./app.js', output), app.replace("'../lib/audit.js'", "'./audit.js'"));
await cp(new URL('../lib/audit.js', import.meta.url), new URL('./audit.js', output));
console.log('Built playground/dist');
