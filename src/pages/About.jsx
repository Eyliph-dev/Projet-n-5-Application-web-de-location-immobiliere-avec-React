import aboutBanner from '../assets/img-about-banner.jpg'
import Banner from '../components/Banner'

function About() {
  return (
    <div>
      <Banner
        image={aboutBanner}
        alt="Parc national de Kluane, Yukon, Canada"
        overlay={0.3}
      />
    </div>
  )
}

export default About
