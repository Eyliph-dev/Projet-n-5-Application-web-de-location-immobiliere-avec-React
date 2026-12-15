import { useEffect, useState } from 'react'
import { getLogementById } from '../services/api.js'

export function useLogement(id) {
  const [logement, setLogement] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  // Effectué seulement au 1er affichage et à chaque changement de id
  useEffect(() => {
    async function loadLogement() {
      try {
        // On essaie de récupérer les données
        const data = await getLogementById(id)
        setLogement(data)
      } catch (error) {
        // Si ça échoue, on arrive ici
        console.error(error)
        setHasError(true)
      } finally {
        // Dans tous les cas, le chargement est terminé
        setIsLoading(false)
      }
    }
    loadLogement()
  }, [id])

  return { logement, isLoading, hasError }
}
