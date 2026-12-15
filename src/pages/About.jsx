import aboutBanner from '../assets/img-about-banner.jpg'
import Banner from '../components/Banner'
import Collapse from '../components/Collapse'
import './About.scss'
import { aboutValues } from '../data/aboutValues'

function About() {
  return (
    <div>
      <h1 className="visually-hidden">À propos</h1>
      <Banner
        image={aboutBanner}
        alt="Parc national de Kluane, Yukon, Canada"
        overlay={0.3}
      />
      <div className="about__collapses">
        {aboutValues.map((aboutValue) => (
          <Collapse
            key={aboutValue.title}
            title={aboutValue.title}
            content={aboutValue.content}
          />
        ))}
      </div>
    </div>
  )
}

export default About
