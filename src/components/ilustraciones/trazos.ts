// Piezas de dibujo que comparten las escenas: trazo negro, relleno acento y blanco.
const A = 'var(--color-acento)';
const N = 'var(--color-negro)';
const B = 'var(--color-blanco)';
const T = `stroke="${N}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
const ONDA = [30, 62, 110, 70, 150, 190, 120, 170, 90, 140, 60, 40];

const caja = (x: number, y: number, w: number, h: number, f: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${T}/>`;
const linea = (x: number, y: number, w: number, c = N) => `<rect x="${x}" y="${y}" width="${w}" height="12" fill="${c}"/>`;
const ventana = (x: number, y: number, w: number, h: number, f: string, dentro: string) =>
  `<g transform="translate(${x} ${y})"><rect x="14" y="14" width="${w}" height="${h}"/>${caja(0, 0, w, h, f)}${caja(0, 0, w, 38, N)}<circle cx="22" cy="19" r="7" fill="${A}"/><circle cx="46" cy="19" r="7" fill="${B}"/>${dentro}</g>`;
const onda = (x: number, y: number, k: number, paso: number) =>
  ONDA.map((h, i) => `<rect x="${x + i * paso}" y="${y - (h * k) / 2}" width="${paso * 0.6}" height="${h * k}" fill="${i > 3 && i < 8 ? B : N}"/>`).join('');
const codigo = (x: number, y: number) =>
  [[0, 90], [30, 130], [30, 70], [60, 110], [30, 95], [0, 60]].map(([dx, w], i) => linea(x + dx, y + i * 28, w, i % 2 ? A : N)).join('');
const cursor = `<path transform="translate(330 455)" d="M0 0V84L21 65 35 98 53 90 39 58H67Z" fill="${B}" ${T}/>`;
const cubo = `<g transform="translate(140 650) scale(1.15)" ${T}><path d="M0-90 80-45 0 0-80-45Z" fill="${B}"/><path d="M-80-45 0 0V92L-80 46Z" fill="${A}"/><path d="M80-45 0 0V92L80 46Z"/></g>`;

const lienzo = (fondo: string, patron: string) => `<rect width="440" height="820" fill="${fondo}"/><rect width="440" height="820" fill="url(#${patron})"/>`;

export const escenas = {
  proyectos: {
    defs: `<pattern id="cuadricula" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0H0V34" fill="none" stroke="${A}" stroke-width="2" opacity=".55"/></pattern>`,
    dibujo: lienzo(B, 'cuadricula') + ventana(36, 70, 310, 250, B, codigo(34, 72)) + ventana(96, 300, 300, 220, A, onda(28, 130, 0.75, 21)) + cubo +
      [[262, 600, A], [338, 600, B], [262, 676, N], [338, 676, A]].map(([x, y, f]) => caja(+x, +y, 60, 60, String(f))).join('') + cursor,
  },
  sobre: {
    defs: `<pattern id="puntos" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="4" fill="${A}" opacity=".6"/></pattern>`,
    dibujo: lienzo(N, 'puntos') + `<rect y="610" width="440" height="210" fill="${A}"/><path d="M0 610H440" stroke="${B}" stroke-width="7"/>` +
      `<g ${T}><path d="M112 540h70v70h-70z" fill="${B}"/><path d="M70 596h154v22H70z" fill="${B}"/></g>` +
      caja(24, 290, 256, 256, B) + caja(46, 312, 212, 190, A) + caja(308, 330, 112, 288, B) +
      `<path d="M116 382l-34 28 34 28M188 382l34 28-34 28M164 366l-24 88" fill="none" stroke="${N}" stroke-width="13"/>` +
      [395, 480, 565].map((y) => `<circle cx="364" cy="${y}" r="32"/><circle cx="364" cy="${y}" r="20" fill="none" stroke="${A}" stroke-width="8" stroke-dasharray="15 6"/>`).join('') +
      `<path d="M40 672H300L322 740H18Z" fill="${B}" ${T}/>` +
      [0, 1, 2].map((j) => `<path d="M${52 - j * 6} ${688 + j * 18}H${(292 + j * 6)}" stroke="${N}" stroke-width="11" stroke-dasharray="21 9"/>`).join('') +
      `<path d="M346 670h52v66h-52zM398 684h20v34h-20" fill="${B}" ${T}/>` +
      `<g fill="none" stroke="${B}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M92 120 40 172l52 52M178 120l52 52-52 52M320 110l-40 126"/></g>`,
  },
  contacto: {
    defs: `<pattern id="rayas" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="26" fill="${N}" opacity=".13"/></pattern>`,
    dibujo: lienzo(A, 'rayas') + `<g ${T}><path d="M50 90H330V240H180L120 300V240H50Z" fill="${B}"/><path d="M400 330H190V440H320L360 484V440H400Z"/><path d="M66 540H386V760H66Z" fill="${B}"/><path d="M66 540 226 668 386 540" fill="${A}"/><path d="M66 760 180 632M386 760 272 632" fill="none"/></g>` +
      linea(88, 136, 200) + linea(88, 172, 140, A) + [246, 295, 344].map((x) => `<circle cx="${x}" cy="385" r="11" fill="${B}"/>`).join(''),
  },
};
