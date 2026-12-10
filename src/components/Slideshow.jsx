import './Slideshow.scss'
import arrowBackward from '../assets/arrow-backward.svg'
import arrowForward from '../assets/arrow-forward.svg'
import { useState } from 'react'

function Slideshow({ pictures, title }) {
  const [index, setIndex] = useState(0)
  function goToNext() {
    if (index === pictures.length - 1) {
      setIndex(0)
    } else {
      setIndex(index + 1)
    }
  }

  function goToPrevious() {
    if (index === 0) {
      setIndex(pictures.length - 1)
    } else {
      setIndex(index - 1)
    }
  }

  return (
    <div className="slideshow">
      <div
        className="slideshow__track"
        style={{ transform: `translateX(${-100 * index}%)` }}
      >
        {pictures.map((picture, i) => (
          <img
            key={picture}
            className="slideshow__image"
            aria-hidden={i !== index}
            src={picture}
            alt={`${title}, photo ${i + 1} sur ${pictures.length}`}
          />
        ))}
      </div>
      {pictures.length > 1 && (
        <>
          <button
            type="button"
            className="slideshow__arrow slideshow__arrow--previous"
            onClick={goToPrevious}
          >
            <img
              className="slideshow__arrow-icon"
              src={arrowBackward}
              alt="Image précédente"
            />
          </button>
          <span className="slideshow__counter">
            {index + 1}/{pictures.length}
          </span>
          <button
            type="button"
            className="slideshow__arrow slideshow__arrow--next"
            onClick={goToNext}
          >
            <img
              className="slideshow__arrow-icon"
              src={arrowForward}
              alt="Image suivante"
            />
          </button>
        </>
      )}
    </div>
  )
}
export default Slideshow
