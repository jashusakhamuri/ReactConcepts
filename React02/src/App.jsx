import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import  Counter from './Component/Counter/index'
import Render from './Component/Counter/render'

const App = () => {
  return (
  <div>
  <Counter />
  <Render greeting="logout" name="Banti"  />  
  </div>
  )

}

export default App;


