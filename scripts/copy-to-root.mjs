import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';

// Compatibilidad con GitHub Pages configured como "Deploy from a branch":
// publica también el sitio compilado en la raíz del repositorio.
const root = process.cwd();
const dist = join(root, 'dist');

await rm(join(root, '_astro'), { recursive: true, force: true });
await mkdir(join(root, 'images'), { recursive: true });

for (const entry of await readdir(dist)) {
  if (entry === '.gitkeep') continue;
  await cp(join(dist, entry), join(root, entry), { recursive: true });
}

console.log('Sitio estático sincronizado en la raíz del repositorio.');
