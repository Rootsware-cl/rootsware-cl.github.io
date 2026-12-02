# Rootsware

**Software e infraestructura para necesidades reales.**

Rootsware diseña, desarrolla y mantiene software para organizaciones con necesidades distintas:
sistemas a medida, aplicaciones web y móviles, aulas virtuales con Moodle y tiendas en línea con
WooCommerce. También configura y mantiene la infraestructura que hace funcionar esos servicios:
dominios, DNS, correo, servidores, despliegues y entornos.

El sitio explica qué puede construir Rootsware, cómo define cada solución y cómo iniciar una
conversación. El único canal de contacto del sitio es **hola@rootsware.cl**.

## Identidad visual

- Fondo marfil (`#f7f4eb`) y blanco cálido (`#fffdf7`).
- Verde bosque (`#143b2e`) como color principal y verde pálido (`#e6eee3`) para superficies.
- Lima (`#d2eb7b`) en acentos pequeños y terracota (`#a6533b`) en etiquetas.
- Tipografía del sistema: sans para interfaz y serif local para el acento editorial.
- Marca propia en SVG: una estructura que se ramifica y termina en módulos.
- La portada y el resto de la landing viven en `src/pages/index.astro`, con su sistema visual en
  `src/styles/landing.css`. Los iconos de servicios y las vistas de casos están en
  `src/components/ServiceIcon.astro` y `src/components/CaseVisual.astro`.
- Sin fuentes externas ni APIs externas. La landing es estática; el único JavaScript es un manejador
  inline que cierra el menú móvil al elegir una sección. Las animaciones decorativas respetan
  `prefers-reduced-motion`.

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

## Preparar capturas para el portafolio

El portafolio muestra vistas ilustrativas hasta que haya capturas autorizadas para publicación. Antes
de añadir imágenes, elimina cualquier información personal o clínica. `src/components/CaseVisual.astro`
detecta automáticamente si el archivo está presente en `public/images/`: si existe, muestra la
imagen; si no, mantiene la vista ilustrativa claramente identificada.

Nombres de archivo esperados:

| Archivo en `public/images/` | Sección |
| --- | --- |
| `proyecto-centro-rehabilitacion.webp` | Sistema para un centro de rehabilitación |
| `proyecto-centro-medico.webp` | Sistema para un centro médico |

Las imágenes se renderizan con `object-fit: cover` y texto alternativo descriptivo definido en
`src/pages/index.astro`. Al agregar una captura, se muestra el texto alternativo como leyenda. Las
imágenes anteriores se retiraron del sitio porque contenían información identificable.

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
