# Portafolio de Victor Lee

Sitio estático con Astro, TypeScript y Tailwind.

## Ejecutar

Necesitas Node 22.23.4 o superior.

```bash
npm install
npm run dev              # http://localhost:4321
npm run dev -- --host    # muestra una dirección "Network" para abrirlo en el celular (misma red Wi-Fi)
npm run build            # revisa tipos y contenido, y genera dist/
```

## Agregar un proyecto

1. Crea una carpeta en `src/content/proyectos/es/`. Su nombre será la dirección: `mi-proyecto`.
2. Pon dentro la portada (JPG, PNG, WebP o SVG, en proporción 2:1).
3. Crea `index.md`:

```md
---
title: Nombre del proyecto
summary: Qué hace, en una frase (máximo 160 caracteres).
date: 2026-12-22
stack: [Astro, TypeScript]
featured: true
cover: ./portada.jpg
coverAlt: Qué se ve en la portada, para lectores de pantalla.
demo: https://ejemplo.com
repo: https://github.com/usuario/repo
---

## Problema
## Mi aporte
## Decisiones técnicas
## Resultado
## Qué aprendí
```

`demo` y `repo` son opcionales. No hay que tocar código. Si falta un campo o tiene un formato incorrecto, `npm run build` falla y dice cuál es.
Primero salen los proyectos con `featured: true` y, dentro de cada grupo, los más recientes.

## Dónde cambiar cada cosa

| Qué | Dónde |
|---|---|
| Colores, fuentes, espacios, curvas y duraciones | `src/styles/tokens.css` |
| Animaciones entre páginas | `src/styles/transiciones.css` |
| Textos de la interfaz | `src/i18n/es.ts` |
| Correo, redes y CV | `src/lib/sitio.ts` |

## Actualizar el CV

Reemplaza `public/cv/victor-lee-es.pdf`. El archivo es público: quita antes teléfono, dirección y datos de otras personas.

## Publicar en Vercel

Sube el repositorio a GitHub, entra a Vercel, elige **Add New > Project** e importa el repositorio. Vercel reconoce Astro solo.

## Pendientes

Busca la palabra `PENDIENTE` en `src/`.
