import Banner from '../components/Banner'
import homePageBanner from '../assets/img-home-page-banner.jpg'
import Card from '../components/Card'
import './Home.scss'
import { useLogements } from '../hooks/useLogements'

function Home() {
  const { logements, isLoading, hasError } = useLogements()

  return (
    <div>
      <Banner
        image={homePageBanner}
        text="Chez vous, partout et ailleurs"
        alt="Côte de l'ouest des États-Unis"
        overlay={0.6}
        shadow={true}
      />
      {isLoading && <p>Chargement des logements…</p>}
      {hasError && (
        <p role="alert">
          Impossible de charger les logements. Réessayez plus tard.
        </p>
      )}
      {!isLoading && !hasError && (
        <section className="home__cards">
          <ul className="home__cards-list">
            {logements.map((logement) => (
              <li key={logement.id}>
                <Card
                  id={logement.id}
                  title={logement.title}
                  cover={logement.cover}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

export default Home
