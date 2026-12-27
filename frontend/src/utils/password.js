/** Requisitos de la contraseña. Deben coincidir con la política del user pool de Cognito. */
export const PASSWORD_RULES = [
  { label: '8+ caracteres', error: 'La contraseña debe tener al menos 8 caracteres.', test: (p) => p.length >= 8 },
  { label: 'Número', error: 'La contraseña debe incluir al menos un número.', test: (p) => /\d/.test(p) },
  { label: 'Mayúscula', error: 'La contraseña debe incluir al menos una mayúscula.', test: (p) => /[A-Z]/.test(p) },
  { label: 'Minúscula', error: 'La contraseña debe incluir al menos una minúscula.', test: (p) => /[a-z]/.test(p) }
]

/** @returns {string|undefined} Primer requisito que no se cumple. */
export const passwordError = (password) => PASSWORD_RULES.find((rule) => !rule.test(password))?.error
