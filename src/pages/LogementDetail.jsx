import logements from '../data/logements.json'
import { useParams, Navigate } from 'react-router-dom'

function LogementDetail() {
  const { id } = useParams()
  const logement = logements.find((item) => item.id === id)

  if (!logement) {
    return <Navigate to="/404" replace />
  }

  return (
    <div className="logement-detail">
      <h1>Détail du logement : {logement.title}</h1>
      <p>Contenu du détail du logement</p>
    </div>
  )
}

export default LogementDetail
