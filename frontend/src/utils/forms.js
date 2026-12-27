/** Lleva el foco al campo que hay que corregir, buscado por su `id` o su `name`. */
export const focusField = (event, field) => event.target.elements.namedItem(field)?.focus()

/** Directiva para el primer campo de un paso que aparece al avanzar en el formulario. */
export const vFocus = { mounted: (el) => el.focus() }
