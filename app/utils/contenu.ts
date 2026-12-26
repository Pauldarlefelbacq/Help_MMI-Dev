/** Découpe un contenu texte : 1re ligne = titre, lignes suivantes non vides. */
export function decouperContenu(text: string) {
  const [titre = '', ...lignes] = text.trim().split('\n').map(l => l.trim()).filter(Boolean)
  return { titre, lignes }
}
