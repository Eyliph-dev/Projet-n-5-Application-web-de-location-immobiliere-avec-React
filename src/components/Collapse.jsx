import './Collapse.scss'
import arrowCollapse from '../assets/arrow-collapse.svg'
import { useState } from 'react'

function Collapse({ title, content }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="collapse">
      <h2 className="collapse__header">
        <button
          className="collapse__toggle"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
        >
          <span className="collapse__title">{title}</span>
          <img
            className={
              isOpen ? 'collapse__icon collapse__icon--open' : 'collapse__icon'
            }
            src={arrowCollapse}
            alt=""
          />
        </button>
      </h2>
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
