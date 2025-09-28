import { useState } from 'react'
import AvisoEmpleos from './Components/AvisoEmpleos'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='Appbody'>
      <nav>Funciones de la app</nav>
      <main>
       <ul>
        <h1>Avisos de Empleo</h1>
        <li><AvisoEmpleos /></li>
        </ul> 
       
      </main>
    </div>
      
  )

}

export default App
