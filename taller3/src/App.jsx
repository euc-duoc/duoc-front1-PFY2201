import { useState } from 'react'
import './App.css'
import Header from './components/layout/Header'
import Menu from './components/layout/Menu'
import Principal from './components/layout/Principal'

function App() {
  const [count, setCount] = useState(0)

  return <div className="contenedor">
      <div className="row">
          <Header />
      </div>

      <div className="row">
          <Menu />
      </div>

      <div className="row">
          <Principal titulo="Otros" />
      </div>

      <div className="row text-center">
          
      </div>
  </div>  
}

export default App
