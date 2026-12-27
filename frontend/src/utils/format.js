/** Precio en euros con formato español: 25 → "25,00 €". */
export function formatPrice(value) {
  const n = Number(value)
  if (isNaN(n) || n < 0) return '0,00 €'
  return n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })
}

/** "1 artículo", "2 artículos". */
export const formatItems = (count) => `${count} ${count === 1 ? 'artículo' : 'artículos'}`
