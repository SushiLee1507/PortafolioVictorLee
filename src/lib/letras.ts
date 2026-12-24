import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import opentype from 'opentype.js';

// Se ejecuta solo al compilar: convierte texto en trazos SVG recortados a la tinta.
// Así las palabras se pueden estirar con transform, sin medir nada en el navegador.
const archivo = readFileSync(resolve('node_modules/@fontsource/anton/files/anton-latin-400-normal.woff'));
const fuente = opentype.parse(archivo.buffer.slice(archivo.byteOffset, archivo.byteOffset + archivo.byteLength));
const CUERPO = 200;

export function trazarTexto(texto: string) {
  let x = 0;
  const letras: string[] = [];
  const caja = { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity };

  for (const caracter of texto.toLocaleUpperCase('es')) {
    const trazo = fuente.getPath(caracter, x, 0, CUERPO);
    if (caracter !== ' ') {
      const b = trazo.getBoundingBox();
      caja.x1 = Math.min(caja.x1, b.x1);
      caja.y1 = Math.min(caja.y1, b.y1);
      caja.x2 = Math.max(caja.x2, b.x2);
      caja.y2 = Math.max(caja.y2, b.y2);
      letras.push(trazo.toPathData(1));
    }
    x += fuente.getAdvanceWidth(caracter, CUERPO);
  }
  return { letras, caja, ancho: caja.x2 - caja.x1, alto: caja.y2 - caja.y1 };
}
