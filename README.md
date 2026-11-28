# 🌱 Rootsware

### Tecnología hecha para lo que necesitas.

Rootsware crea software y soluciones digitales a medida para empresas e instituciones. Transformamos ideas, necesidades y procesos en herramientas pensadas para las personas que las usan y para la forma en que cada organización trabaja.

Desde la definición de una solución hasta su desarrollo y puesta en marcha, combinamos conocimiento técnico con una comunicación clara y cercana.

---

## ✨ Qué hacemos

### Software a medida
Desarrollamos sistemas y herramientas digitales que responden a las necesidades y procesos de cada organización.

### Arquitectura y desarrollo de software
Diseñamos y construimos soluciones con atención a su estructura, mantenimiento y capacidad de evolucionar.

### Desarrollo web
Creamos sitios y plataformas web funcionales, accesibles desde distintos dispositivos y alineados con los objetivos de cada proyecto.

### Moodle y plataformas de aprendizaje
Implementamos y personalizamos plataformas para cursos, capacitación y experiencias de aprendizaje en línea.

### E-commerce con WooCommerce
Creamos y adaptamos tiendas en línea para organizar catálogos y ofrecer productos por internet.

### Aplicaciones
Convertimos ideas, servicios y procesos en herramientas digitales útiles para quienes las necesitan.

---

## 🧭 Cómo trabajamos

1. **Conversamos:** entendemos la necesidad, el contexto y a las personas que usarán la solución.
2. **Definimos:** acordamos objetivos, funcionalidades prioritarias y alcance.
3. **Desarrollamos:** construimos la solución y revisamos los avances durante el proceso.
4. **Ponemos en marcha:** preparamos la herramienta para su uso y conversamos sobre próximos pasos.

---

## 💡 Nuestro enfoque

Cada proyecto parte por comprender el desafío. A partir de ahí, definimos una solución adecuada y tomamos decisiones técnicas pensando en su uso real y en cómo podrá evolucionar.

---

## 📬 Hablemos de tu proyecto

¿Tienes una idea, un proceso que quieres mejorar o una herramienta que necesitas?

**[Escríbenos](mailto:hola@rootsware.cl)** y conversemos.

---

<sub>Rootsware — Software y soluciones digitales a medida.</sub>

---

## 🛠️ Desarrollo y publicación

El sitio está construido con **Astro** (`output: "static"`) y **Tailwind CSS** como dependencia de desarrollo. No hay JavaScript del lado del cliente ni servicios externos.

```bash
npm install
npm run dev      # servidor local
npm run build    # genera la versión estática en dist/
npm run preview  # revisa dist/ localmente
```

`astro.config.mjs` publica en `/` por defecto, que es lo correcto para `rootsware-cl.github.io` o un dominio propio. Si el sitio se publica bajo la ruta de un repositorio de proyecto, define `BASE_PATH=/nombre-del-repo` (el workflow de GitHub Pages lo calcula automáticamente). Para un dominio propio, ajusta `SITE_URL` o edita `site` en `astro.config.mjs`.

La publicación se realiza con el workflow `.github/workflows/deploy.yml` al hacer push a `main`.