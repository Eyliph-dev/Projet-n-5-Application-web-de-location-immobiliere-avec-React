import { useEffect, useState } from 'react'
import { getLogements } from '../services/api.js'

export function useLogements() {
  const [logements, setLogements] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  // Effectué seulement au 1er affichage
  useEffect(() => {
    async function loadLogements() {
      try {
        // On essaie de récupérer les données
        const data = await getLogements()
        setLogements(data)
      } catch (error) {
        // Si ça échoue, on arrive ici
        console.error(error)
        setHasError(true)
      } finally {
        // Dans tous les cas, le chargement est terminé
        setIsLoading(false)
      }
    }
    loadLogements()
  }, [])

  // On renvoie ce dont la page a besoin, regroupé dans un objet
  return { logements, isLoading, hasError }
}
