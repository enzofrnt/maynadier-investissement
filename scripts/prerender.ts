/**
 * Dernière étape de la construction : écrit chaque page en HTML complet dans dist.
 * Les moteurs de recherche et les navigateurs lents lisent ainsi le texte sans attendre React.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

interface ServerEntry {
  pagePaths: string[];
  renderPage: (path: string) => { head: string; html: string };
}

const root = join(import.meta.dirname, '..');
const dist = join(root, 'dist');
const serverDist = join(root, 'dist-ssr');

const entryUrl = pathToFileURL(join(serverDist, 'entry-server.js')).href;
const { pagePaths, renderPage } = (await import(entryUrl)) as ServerEntry;
const template = await readFile(join(dist, 'index.html'), 'utf8');

async function writePage(path: string, file: string) {
  const { head, html } = renderPage(path);
  const page = template
    .replace('<!--app-head-->', () => head)
    .replace('<!--app-html-->', () => html);
  const target = join(dist, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, page);
  console.log(`page écrite : ${file}`);
}

for (const path of pagePaths) await writePage(path, join(path, 'index.html'));
await writePage('/404', '404.html');
await rm(serverDist, { recursive: true });
