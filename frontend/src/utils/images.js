import { cdnUrl } from './cdn'

/** Imagen por defecto de una galería, a partir de su ruta en el CDN. */
export const cdnImage = (path) => ({
  filename: path.split('/').pop(),
  url: `${cdnUrl}${path}`
})

/** Texto alternativo a partir del nombre: "gienco-saludo-banda.webp" → "Gienco saludo banda". */
export function filenameToAlt(filename) {
  const cleaned = String(filename || '')
    .replace(/\.(webp|jpe?g|png)$/i, '')
    .replace(/[-_]+/g, ' ')
    .trim()
  return cleaned ? cleaned.charAt(0).toUpperCase() + cleaned.slice(1) : 'Imagen de Gienco'
}
