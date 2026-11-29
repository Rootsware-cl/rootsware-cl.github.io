# Rootsware

**Software e infraestructura para necesidades reales.**

Rootsware diseña y desarrolla software a medida para organizaciones con necesidades distintas:
sistemas internos, aplicaciones móviles y web, aulas virtuales con Moodle, tiendas en línea y
plataformas web. También configura y mantiene la infraestructura que hace funcionar esos servicios:
dominios, DNS, correo, servidores, despliegues y entornos. Los proyectos de salud y rehabilitación
son ejemplos de experiencia previa, no un listado cerrado de rubros.

El sitio explica qué puede construir Rootsware, cómo define cada solución y cómo iniciar una
conversación. El único canal de contacto del sitio es **hola@rootsware.cl**.

## Identidad visual

- Fondo marfil (`#f7f4eb`) y blanco cálido (`#fffdf7`).
- Verde bosque (`#143b2e`) como color principal y verde pálido (`#e6eee3`) para superficies.
- Lima (`#d2eb7b`) en acentos pequeños y terracota (`#a6533b`) en etiquetas.
- Tipografía del sistema: sans para interfaz y serif local para el acento editorial.
- Marca propia en SVG: una estructura que se ramifica y termina en módulos.
- El wordmark del navbar alterna variantes tipográficas con un scramble rápido tipo matrix solo en las letras que cambian: las variantes permanecen cerca de 3 s y `Rootsware` 5 s. `aria-label="Rootsware"` queda fijo y no hay animación si el sistema pide movimiento reducido.
- Sin fuentes externas ni APIs externas; el único JavaScript es el del wordmark del navbar.

Todos los valores están definidos como variables CSS en `src/styles/global.css`.

## Stack

Astro con salida estática (`output: 'static'`) y Tailwind CSS instalado localmente como dependencia
de desarrollo. No hay renderizado en servidor, middleware, endpoints ni backend.

```bash
npm install
npm run dev      # servidor local
npm run build    # genera la versión estática en dist/
npm run preview  # revisa dist/ localmente
```

El correo y los enlaces de navegación se centralizan en `src/data/site.js`.

## Reemplazar las capturas ilustrativas

El portafolio «Experiencia en proyectos» muestra las capturas en un carrusel con flechas, puntos y un
botón «Expandir» que abre una vista ampliada. La sección «Soluciones en contexto» usa espacios
ilustrativos hechos con CSS mientras no existan capturas reales. `src/components/ProjectVisual.astro`
detecta automáticamente si el archivo está presente en `public/images/`: si existe, muestra la
imagen; si no, mantiene el placeholder sin enlaces rotos. No hay que editar el componente.

Nombres de archivo esperados:

| Archivo en `public/images/` | Sección |
| --- | --- |
| `software-rehabilitacion.webp` | Captura 1 del carrusel de rehabilitación |
| `software-rehabilitacion-2.webp` | Captura 2 del carrusel de rehabilitación |
| `software-rehabilitacion-3.webp` | Captura 3 del carrusel de rehabilitación |
| `software-rehabilitacion-4.webp` | Captura 4 del carrusel de rehabilitación |
| `software-centro-medico.webp` | Software para centros médicos |
| `app-movil.webp` | Aplicaciones móviles |
| `aula-virtual-moodle.webp` | Aulas virtuales con Moodle |
| `infraestructura.webp` | Infraestructura y arquitectura cloud |

Las imágenes se renderizan con `object-fit: cover` y texto alternativo descriptivo definido en
`src/pages/index.astro`. Las leyendas dicen «Captura del proyecto próximamente · Vista ilustrativa»
mientras no existe el archivo; al agregarlo, se muestra el texto alternativo como leyenda. Las cuatro
capturas de rehabilitación ya están incluidas en `public/images/`; la de centro médico sigue en
espera. La carpeta original de capturas se ignora en Git y no se publica.

## Publicación en GitHub Pages

El repositorio es `Rootsware-cl/rootsware-cl.github.io`, por lo que la ruta base es `/`.
`astro.config.mjs` calcula la base desde `GITHUB_REPOSITORY`; si el sitio se publica bajo un
repositorio de proyecto, el workflow define `BASE_PATH=/nombre-del-repositorio` automáticamente.
El helper `asset()` de `src/data/site.js` usa `import.meta.env.BASE_URL` para los recursos locales, así que funcionan con cualquier base.

El workflow `.github/workflows/deploy.yml` compila y publica `dist/` al hacer push a `main` (o
manualmente desde Actions). Para eso, el origen de GitHub Pages debe ser «GitHub Actions».

El repositorio también está preparado para la configuración actual de Pages («Deploy from a
branch»): `npm run build` genera `dist/` y `scripts/copy-to-root.mjs` sincroniza esa misma salida en
la raíz (`index.html`, `_astro/`, `favicon.svg`, `images/` y `.nojekyll`). Así, `README.md` deja de
mostrarse como portada. Tras cada cambio, ejecuta `npm run build` y confirma esos archivos junto con
las fuentes. Si más adelante cambias el origen a «GitHub Actions», el workflow publica `dist/` y la
copia de la raíz no interfiere.
