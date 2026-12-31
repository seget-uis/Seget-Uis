// Pone en cada página la versión de seget.css y seget.js, p. ej. assets/js/seget.js?v=1a2b3c4d.
//
// GitHub Pages deja que el navegador guarde los archivos 10 minutos. Al cambiar la dirección cuando
// cambia el contenido, una recarga normal trae el CSS y el JS nuevos y nunca se mezclan con los viejos.
//
//   node pruebas/version.mjs             actualiza las páginas (ejecutar después de cambiar el CSS o el JS)
//   node pruebas/version.mjs --revisar   solo comprueba; termina con código 1 si alguna está desactualizada

import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const revisar = process.argv.includes('--revisar');
const huella = (ruta) => createHash('sha256').update(fs.readFileSync(path.join(RAIZ, ruta))).digest('hex').slice(0, 8);

const viejas = [];
for (const pagina of fs.readdirSync(RAIZ).filter((f) => f.endsWith('.html'))) {
  const archivo = path.join(RAIZ, pagina);
  const antes = fs.readFileSync(archivo, 'utf8');
  const despues = antes.replace(/(assets\/(?:css\/seget\.css|js\/seget\.js))(?:\?v=\w+)?"/g, (_, ruta) => `${ruta}?v=${huella(ruta)}"`);
  if (despues === antes) continue;
  viejas.push(pagina);
  if (!revisar) fs.writeFileSync(archivo, despues);
}
if (!viejas.length) console.log('Versiones al día.');
else if (!revisar) console.log(`Versión actualizada en: ${viejas.join(', ')}`);
else {
  console.error(`Versión desactualizada en: ${viejas.join(', ')}. Ejecute: node pruebas/version.mjs`);
  process.exit(1);
}
