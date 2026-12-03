import { Routes, Route } from 'react-router-dom'
import Accueil from './pages/Home.jsx'
import LogementDetail from './pages/LogementDetail.jsx'
import About from './pages/About.jsx'
import ErrorPage from './pages/ErrorPage.jsx'

function App() {

  return (
    <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/fiche-logement/:id" element={<LogementDetail />} />
        <Route path="/a-propos" element={<About />} />
        <Route path="*" element={<ErrorPage />} />
    </Routes>
  )
}

export default App
