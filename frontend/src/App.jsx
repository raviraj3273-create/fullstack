import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Backend from './Backend'

function App() {
  const [count, setCount] = useState(0)

  return (
    
    <div>
      <h1>Frontend is working</h1>
      <Backend/>
    </div>
      
  )
}

export default App
