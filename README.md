# ILT_ARQ — Archivo de Arquitectura (Ignacio Tovagliari)

Portfolio y archivo editorial de arquitectura desarrollado en **React + Vite**, inspirado en la identidad visual y las publicaciones de [@ilt_arq](https://www.instagram.com/ilt_arq/).

## Estructura del archivo

- **Archivo de Obra** (`src/data/projects.js`): Proyectos, Remodelaciones, Renders y Exploraciones con filtros por categoría, vista en Grilla Editorial y vista en Índice Técnico.
- **Cuaderno Editorial — Obras y Arquitectos** (`src/data/essays.js`): Series *Arquitectura Histórica* y *Arquitectos* con lector editorial completo.
- **Sobre mí & Contacto**: Trayectoria (MMO, FADU UBA, 1° Premio INET 2024, Mención Honorífica NEXO), áreas de trabajo y formulario de contacto.

## Cómo ejecutarlo localmente

Necesitás tener instalado [Node.js](https://nodejs.org/) (versión 18 o superior):

```bash
npm install
npm run dev
```

Para compilar la versión lista para subir a producción (Vercel, Netlify, Cloudflare Pages, etc.):

```bash
npm run build
```

## Cómo cargar tus propias fotos y renders

1. Copiá tus imágenes dentro de `public/images/`.
2. Abrí `src/data/projects.js` y reemplazá la ruta `image` (y `gallery`) de cada proyecto, o agregá nuevas entradas siguiendo el mismo formato.
3. Para sumar nuevas lecturas de obras o arquitectos, editá `src/data/essays.js`.
