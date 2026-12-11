/**
 * Resuelve rutas de archivos en `public/` respetando `import.meta.env.BASE_URL`
 * para que funcionen tanto en desarrollo local (`/`) como en GitHub Pages (`/ilt-arq-portfolio/`).
 */
export function asset(path) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${path.replace(/^\/+/, '')}`;
}
