import './Collapse.scss'
import arrowCollapse from '../assets/arrow-collapse.svg'
import { useState } from 'react'

function Collapse({ title, content }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="collapse">
      <div className="collapse__header">
        <h2 className="collapse__title">{title}</h2>
        <button
          className="collapse__toggle"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
        >
          <img
            className={
              isOpen ? 'collapse__icon collapse__icon--open' : 'collapse__icon'
            }
            src={arrowCollapse}
            alt={isOpen ? 'Fermer' : 'Ouvrir'}
          />
        </button>
      </div>
      <div
        className={
          isOpen
            ? 'collapse__content collapse__content--open'
            : 'collapse__content'
        }
        inert={!isOpen}
      >
        <div className="collapse__inner">{content}</div>
      </div>
    </div>
  )
}

export default Collapse
