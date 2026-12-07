// Ruta pública respetando BASE_PATH (astro.config.mjs).
export const url = (path = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + path;
