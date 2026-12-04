import type { components as S } from './schema'

export type User = S['schemas']['User']
export type Iut = S['schemas']['Iut']
export type Contact = S['schemas']['Contact']
export type Category = S['schemas']['Category']
export type TextContent = S['schemas']['TextContent']
export type FaqComment = S['schemas']['FaqComment']
export type Sponsorship = S['schemas']['Sponsorship']
export type Report = S['schemas']['Report']
export type Aide = S['schemas']['Aid']
export type AideEtapes = S['schemas']['AidStep']

export type PageIut = S['schemas']['PageIut']
export type PageTextContent = S['schemas']['PageTextContent']
export type PageFaqComment = S['schemas']['PageFaqComment']
export type PageReport = S['schemas']['PageReport']

export type RegisterRequest = S['schemas']['RegisterRequest']
export type LoginRequest = S['schemas']['LoginRequest']
export type ApiError = S['schemas']['ApiError']
export type SponsorshipCreate = S['schemas']['SponsorshipCreate']
export type SponsorshipAccept = S['schemas']['SponsorshipAccept']