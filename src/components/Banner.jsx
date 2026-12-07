import './Banner.scss'

function Banner({ image, text, alt, overlay = 0.6 }) {
  return (
    <div className="banner">
      <img src={image} alt={alt} className="banner__img" />
      <div className="banner__overlay" style={{ opacity: overlay }}></div>
      {text && <h1 className="banner__text">{text}</h1>}
    </div>
  )
}

export default Banner
