const API_URL = 'http://localhost:8080/api/properties'

// Récupération des données depuis l'api
export async function getLogements() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error(`Erreur ${response.status}`)
  }

  return response.json()
}
