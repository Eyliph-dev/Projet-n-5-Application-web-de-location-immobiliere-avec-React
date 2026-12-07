import { Link } from 'react-router-dom'
import './Card.scss'

function Card({ id, title, cover }) {
  return (
    <Link to={`/fiche-logement/${id}`} className="card">
      <img src={cover} alt="" className="card__img" />
      <h2 className="card__title">{title}</h2>
    </Link>
  )
}

export default Card
