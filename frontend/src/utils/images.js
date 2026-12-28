import { cdnUrl } from './cdn'

/** Imagen por defecto de una galería, a partir de su ruta en el CDN. */
export const cdnImage = (path) => ({
  filename: path.split('/').pop(),
  url: `${cdnUrl}${path}`
})

/**
 * Texto alternativo a partir del nombre: "gienco-saludo-banda-4f1a2c.webp" → "Gienco saludo banda".
 * El código final lo añade el panel al subir la foto. Se pide un número para no quitar palabras.
 */
export function filenameToAlt(filename) {
  const cleaned = String(filename || '')
    .replace(/(-(?=[a-f]*\d)[0-9a-f]{6})?\.(webp|jpe?g|png)$/i, '')
    .replace(/[-_]+/g, ' ')
    .trim()
  return cleaned ? cleaned.charAt(0).toUpperCase() + cleaned.slice(1) : 'Imagen de Gienco'
}
