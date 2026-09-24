import './App.css'
import Header from './components/Header'
import Contenido from './components/Contenido'
import TarjetaJuego from './components/TarjetaJuego'

function App() {
  let juegoDemo = {
    nombre: "Test",
    img: "/img/juego-dixit.jpg",
    precio: 1
  }

  return (
    <>
      <Header />      
      <Contenido />
    </>
  )
}

export default App
