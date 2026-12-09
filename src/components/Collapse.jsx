import './Collapse.scss'
import arrowOpen from '../assets/arrow-open.svg'

function Collapse({ title, content }) {
  return (
    <div className="collapse">
      <div className="collapse__header">
        <h2 className="collapse__title">{title}</h2>
        <span>
          <img className="collapse__icon" src={arrowOpen} alt="Ouvrir/fermer" />
        </span>
      </div>
      <div className="collapse__content">{content}</div>
    </div>
  )
}

export default Collapse
