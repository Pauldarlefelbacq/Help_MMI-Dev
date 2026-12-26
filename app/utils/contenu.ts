/** Découpe un contenu texte : 1re ligne = titre, lignes suivantes non vides. */
export function decouperContenu(text: string) {
  const [titre = '', ...lignes] = text.trim().split('\n').map(l => l.trim()).filter(Boolean)
  return { titre, lignes }
}

/**
 * Check-list : une ligne qui finit par « : » ouvre un groupe (ex. « Administratif : »),
 * les autres sont les étapes à cocher.
 */
export function decouperChecklist(text: string) {
  const { titre, lignes } = decouperContenu(text)
  const groupes: { titre: string, etapes: string[] }[] = []
  const etapes: string[] = []

  for (const ligne of lignes) {
    if (ligne.endsWith(':')) {
      groupes.push({ titre: ligne.slice(0, -1).trim(), etapes: [] })
    }
    else {
      if (!groupes.length) groupes.push({ titre: '', etapes: [] })
      groupes.at(-1)!.etapes.push(ligne)
      etapes.push(ligne)
    }
  }

  return { titre, etapes, groupes: groupes.filter(g => g.etapes.length) }
}
