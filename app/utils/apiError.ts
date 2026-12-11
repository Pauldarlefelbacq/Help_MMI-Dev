import type { ApiError } from '~/types/types'

export interface ParsedApiError {
  status: number
  message: string
  fields: Record<string, string[]>
}

// Messages affichés à l'utilisateur selon le statut HTTP (jamais de détail technique).
const messagesByStatus: Record<number, string> = {
  401: 'Tu dois être connecté·e pour continuer.',
  403: 'Tu n’as pas accès à cette action.',
  404: 'Cette ressource est introuvable.',
  409: 'Cette ressource existe déjà.',
  422: 'Certains champs sont invalides.',
}

/** Transforme une erreur $fetch en objet simple { status, message, fields }. */
export function parseApiError(err: unknown, overrides: Record<number, string> = {}): ParsedApiError {
  const e = err as { statusCode?: number, status?: number, data?: Partial<ApiError> }
  const status = e?.statusCode ?? e?.status ?? 0
  const fields = e?.data?.error?.fields ?? {}

  const message = overrides[status]
    ?? messagesByStatus[status]
    ?? (status === 0
      ? 'Impossible de joindre le serveur. Vérifie ta connexion.'
      : 'Une erreur est survenue. Réessaie dans un instant.')

  return { status, message, fields }
}
