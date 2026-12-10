import Slideshow from '../components/Slideshow'
import logements from '../data/logements.json'
import './LogementDetail.scss'
import { useParams, Navigate } from 'react-router-dom'

function LogementDetail() {
  const { id } = useParams()
  const logement = logements.find((item) => item.id === id)

  if (!logement) {
    return <Navigate to="/404" replace />
  }

  return (
    <div className="logement-detail">
      <h1 className="visually-hidden">
        Détails du logement : {logement.title}
      </h1>
      <Slideshow pictures={logement.pictures} title={logement.title} />
    </div>
  )
}

export default LogementDetail
