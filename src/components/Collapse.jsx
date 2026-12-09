import './Collapse.scss'
import arrowOpen from '../assets/arrow-open.svg'
import arrowClosed from '../assets/arrow-closed.svg'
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
        >
          <img
            className="collapse__icon"
            src={isOpen ? arrowOpen : arrowClosed}
            alt={isOpen ? 'Fermer' : 'Ouvrir'}
          />
        </button>
      </div>
      {isOpen && <div className="collapse__content">{content}</div>}
    </div>
  )
}

export default Collapse
