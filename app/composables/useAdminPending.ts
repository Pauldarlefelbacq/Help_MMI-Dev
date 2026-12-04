/**
 * Compteurs « à traiter » du back-office (pastille du menu et tableau de bord) :
 * signalements non traités + questions FAQ sans réponse.
 * Après une action, rafraîchir avec refreshNuxtData('admin-pending').
 */
export function useAdminPending() {
  const { signalements, questions } = useAdmin()

  return useAsyncData('admin-pending', async () => {
    const [reports, comments] = await Promise.all([signalements.list(), questions.list()])
    const signalementsATraiter = reports.items.filter(r => !r.statut)
    const questionsEnAttente = comments.items.filter(c => c.repliesCount === 0)
    return {
      signalements: signalementsATraiter,
      questions: questionsEnAttente,
      total: signalementsATraiter.length + questionsEnAttente.length,
    }
  }, { default: () => ({ signalements: [], questions: [], total: 0 }) })
}
