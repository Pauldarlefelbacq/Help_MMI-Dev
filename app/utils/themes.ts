// Les 7 thèmes de l'arborescence. Le slug est celui de la route /themes/[slug].
export const THEMES = [
  { slug: 'logement', label: 'Logement', description: 'APL, résidences, garanties', icon: '/icons/besoins/logement.svg', tone: 'violet' },
  { slug: 'argent', label: 'Argent & bourses', description: 'Bourses, jobs, urgences', icon: '/icons/besoins/finances.svg', tone: 'yellow' },
  { slug: 'sante', label: 'Santé', description: 'Soins, mutuelle, CSS', icon: '/icons/besoins/sante.svg', tone: 'corail' },
  { slug: 'bien-etre', label: 'Bien-être', description: 'Écoute, stress, sport', icon: '/icons/besoins/stress.svg', tone: 'mint' },
  { slug: 'mobilite', label: 'Mobilité', description: 'Transports, permis, Erasmus', icon: '/icons/besoins/deplacement.svg', tone: 'violet' },
  { slug: 'orientation', label: 'Orientation', description: 'Stage, alternance, poursuite', icon: '/icons/besoins/stage.svg', tone: 'yellow' },
  { slug: 'vie-etudiante', label: 'Vie étudiante', description: 'Associations, campus, repas', icon: '/icons/besoins/campus.svg', tone: 'mint' },
] as const

export type ThemeSlug = (typeof THEMES)[number]['slug']

/**
 * L'API n'a pas de notion de thème : une aide ou un contact appartient à un thème
 * quand le nom de sa catégorie contient l'un de ces mots (sans accents).
 */
export const THEME_DETAILS: Record<ThemeSlug, { titre: string, motsCles: string[] }> = {
  'logement': { titre: 'Trouver un toit et le payer', motsCles: ['logement'] },
  'argent': { titre: 'Financer ton année', motsCles: ['argent', 'bourse', 'financ'] },
  'sante': { titre: 'Te soigner sans te ruiner', motsCles: ['sante', 'mutuelle'] },
  'bien-etre': { titre: 'Prendre soin de toi', motsCles: ['bien-etre', 'psy', 'sport'] },
  'mobilite': { titre: 'Te déplacer et partir', motsCles: ['mobilite', 'transport'] },
  'orientation': { titre: 'Préparer la suite', motsCles: ['orientation', 'stage', 'alternance'] },
  'vie-etudiante': { titre: 'Profiter de ta vie étudiante', motsCles: ['vie etudiante', 'campus', 'restauration', 'repas'] },
}

/** Vrai si le libellé d'une catégorie correspond au thème. */
export function estDuTheme(label: string, slug: ThemeSlug): boolean {
  const texte = label.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
  return THEME_DETAILS[slug].motsCles.some(mot => texte.includes(mot))
}

/** Thème d'une catégorie d'aide, pour choisir son icône et sa couleur. */
export function themeDeCategorie(label?: string): ThemeSlug | undefined {
  return label ? THEMES.find(t => estDuTheme(label, t.slug))?.slug : undefined
}
