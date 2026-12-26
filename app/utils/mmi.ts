/** Programme du BUT MMI, repris de la maquette (l'API ne le fournit pas) : à vérifier. */
export const UE = [
  { nom: 'Comprendre', description: 'Analyser les usages, les publics, les stratégies', tone: 'violet', ressources: [['02', 'Ergonomie et accessibilité', 'TD'], ['03', 'Culture numérique', 'CM'], ['04', 'Stratégies de communication', 'TD']] },
  { nom: 'Concevoir', description: 'Imaginer une réponse de communication', tone: 'mint', ressources: [['05', 'Expression et rhétorique', 'TD'], ['06', 'Écriture multimédia et narration', 'TD']] },
  { nom: 'Exprimer', description: 'Créer des contenus visuels, sonores, vidéo', tone: 'yellow', ressources: [['07', 'Production graphique', 'TP'], ['08', 'Culture artistique', 'CM'], ['09', 'Production audio et vidéo', 'TP']] },
  { nom: 'Développer', description: 'Coder des sites et des dispositifs interactifs', tone: 'violet', ressources: [['11', 'Intégration', 'TP'], ['12', 'Développement web', 'TP'], ['13', 'Hébergement', 'TP']] },
  { nom: 'Entreprendre', description: 'Gérer un projet, le droit et l’économie', tone: 'corail', ressources: [['15', 'Gestion de projet', 'TD'], ['16', 'Économie et droit du numérique', 'CM'], ['01', 'Anglais', 'TD'], ['17', 'Projet personnel et professionnel', 'TD']] },
] as const

export const SEMESTRES = [1, 2]

/** Liens à compléter : la maquette ne donne aucune adresse. */
export const ESPACES: { nom: string, description: string, icon: string, tone: 'violet' | 'yellow' | 'mint' | 'light', url?: string }[] = [
  { nom: 'Discord de la promo', description: 'Entraide entre étudiant·es', icon: '/icons/menu/profil.svg', tone: 'violet' },
  { nom: 'Moodle', description: 'Cours, sujets et dépôts', icon: '/icons/menu/livret.svg', tone: 'yellow' },
  { nom: 'Discord avec les profs', description: 'Pose tes questions aux enseignants', icon: '/icons/menu/question.svg', tone: 'mint' },
  { nom: 'Mail étudiant', description: 'Ta boîte universitaire', icon: '/icons/menu/mail.svg', tone: 'light' },
]

export const LOGICIELS = [
  { nom: 'Suite Adobe', description: 'Installée sur les postes des salles MMI', acces: 'Salles MMI' },
  { nom: 'Figma', description: 'Gratuit avec le plan Éducation', acces: 'Gratuit' },
  { nom: 'Visual Studio Code', description: 'Éditeur de code, gratuit', acces: 'Gratuit' },
  { nom: 'Blender', description: '3D et motion, gratuit et libre', acces: 'Gratuit' },
  { nom: 'DaVinci Resolve', description: 'Montage vidéo, version gratuite', acces: 'Gratuit' },
]
