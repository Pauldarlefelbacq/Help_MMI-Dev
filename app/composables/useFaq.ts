import type { FaqComment, PageFaqComment } from '~/types/types'

/** Questions de la FAQ : lecture publique, écriture réservée aux comptes connectés. */
export function useFaq() {
  const api = useApi()

  const questions = () => api<PageFaqComment>('/api/commentaires', { query: { pageSize: 100 } })
  const reponses = (id: number) => api<PageFaqComment>(`/api/commentaires/${id}/reponses`, { query: { pageSize: 100 } })
  const poser = (text: string) => api<FaqComment>('/api/commentaires', { method: 'POST', body: { text } })

  return { questions, reponses, poser }
}
