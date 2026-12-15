import Slideshow from '../components/Slideshow'
import Collapse from '../components/Collapse'
import './LogementDetail.scss'
import { useParams, Navigate } from 'react-router-dom'
import starInactive from '../assets/star-inactive.svg'
import starActive from '../assets/star-active.svg'
import { useLogement } from '../hooks/useLogement'

const STARS = [1, 2, 3, 4, 5]

function LogementDetail() {
  const { id } = useParams()
  const { logement, isLoading, hasError } = useLogement(id)

  if (isLoading) {
    return <p>Chargement du logement…</p>
  }

  if (hasError) {
    return <Navigate to="/404" replace />
  }

  const rating = Number(logement.rating)

  return (
    <div className="logement">
      <Slideshow pictures={logement.pictures} title={logement.title} />
      <div className="logement__infos">
        <div className="logement__main">
          <h1 className="logement__title">{logement.title}</h1>
          <p className="logement__location">{logement.location}</p>
          <ul className="logement__tags">
            {logement.tags.map((tag) => (
              <li className="logement__tag" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
        </div>
        <div className="logement__aside">
          <div
            className="logement__rating"
            role="img"
            aria-label={`Note : ${rating} sur 5`}
          >
            {STARS.map((star) => (
              <img
                key={star}
                className="logement__star"
                src={star <= rating ? starActive : starInactive}
                alt=""
              />
            ))}
          </div>
          <div className="logement__host">
            <p className="logement__host-name">{logement.host.name}</p>
            <img
              className="logement__host-picture"
              src={logement.host.picture}
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="logement__collapses">
        <Collapse title="Description" content={logement.description} />
        <Collapse
          title="Équipements"
          content={
            <ul className="logement__equipments">
              {logement.equipments.map((equipment) => (
                <li key={equipment}>{equipment}</li>
              ))}
            </ul>
          }
        />
      </div>
    </div>
  )
}

export default LogementDetail
