import { Routes, Route } from 'react-router-dom'
import Titulo from './components/Titulo'
import Menu from './components/Menu'
import Redes from './components/Redes'
import Footer from './components/Footer'
import Inicio from './pages/Inicio'
import Carrusel from './pages/Carrusel'
import Galeria from './pages/Galeria'
import Deseos from './pages/Deseos'
import Cuenta from './pages/Cuenta'

export default function App() {
  return (
    <div className="sitio">
      <Titulo />
      <Menu />
      <div className="cuerpo">
        <main className="contenido">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/carrusel" element={<Carrusel />} />
            <Route path="/galeria" element={<Galeria />} />
            <Route path="/deseos" element={<Deseos />} />
            <Route path="/cuenta" element={<Cuenta />} />
          </Routes>
        </main>
        <Redes />
      </div>
      <Footer />
    </div>
  )
}
