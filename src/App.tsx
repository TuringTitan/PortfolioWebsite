import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import headshotImg  from './assets/Headshot.jpg'
import './App.css'

function App() {

  return (
    <>
      <div className='flexContainer'>
        <h1> Hi, I am Troy Andrews </h1>
        <h2> A Full Stack Extroardinaire!</h2>
        <div>
          <img src={headshotImg} alt="Professional Headshot" />
        </div>
        <button> Start? </button>
      </div>
      <footer>
      </footer>
    </>
  )
}

export default App
