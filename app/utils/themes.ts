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
