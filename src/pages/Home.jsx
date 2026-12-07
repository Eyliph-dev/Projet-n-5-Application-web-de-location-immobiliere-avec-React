import Banner from '../components/Banner'
import homePageBanner from '../assets/img-home-page-banner.jpg'

function Home() {
  return (
    <div>
      <Banner
        image={homePageBanner}
        text="Chez vous, partout et ailleurs"
        alt="Côte de l'ouest des États-Unis"
        overlay={0.6}
      />
    </div>
  )
}

export default Home
