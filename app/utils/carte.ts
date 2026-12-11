import type { Contact } from '~/types/types'

/** Un point affiché par <CarteMap>. */
export interface CartePoint {
  id: number | string
  lat: number
  lng: number
  label?: string
  /** Page ouverte au clic sur le pin */
  to?: string
}

/** Contacts → points de carte (les contacts sans coordonnées sont ignorés). */
export function contactsVersPoints(contacts: Contact[]): CartePoint[] {
  return contacts
    .filter((c): c is Contact & { lat: number, lng: number } => c.lat !== null && c.lng !== null)
    .map(c => ({ id: c.id, lat: c.lat, lng: c.lng, label: c.service, to: `/contacts/${c.id}` }))
}
