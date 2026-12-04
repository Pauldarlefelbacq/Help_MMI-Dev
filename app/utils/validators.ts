// Règles de validation côté client. L'API reste la source de vérité (erreurs 422).

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(value: string): string | undefined {
  if (!value.trim()) return 'Renseigne ton adresse email.'
  if (!EMAIL_PATTERN.test(value.trim())) return 'Cette adresse email n’est pas valide.'
}

export function validateRequired(value: string, message: string): string | undefined {
  if (!value.trim()) return message
}

export function validateNewPassword(value: string): string | undefined {
  if (!value) return 'Choisis un mot de passe.'
  if (value.length < 8) return 'Ton mot de passe doit contenir au moins 8 caractères.'
  if (!/\d/.test(value)) return 'Ton mot de passe doit contenir au moins 1 chiffre.'
  // bcrypt : 72 octets UTF-8 maximum (cf. RegisterRequest.password)
  if (new TextEncoder().encode(value).length > 72) return 'Ton mot de passe est trop long (72 octets maximum).'
}

/** Première erreur de champ renvoyée par l'API, sous forme de texte. */
export function firstFieldError(fields: Record<string, string[]>, key: string): string | undefined {
  return fields[key]?.[0]
}
