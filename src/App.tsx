import { useState } from 'react'
import headshotImg  from './assets/Headshot.jpg'
import './App.css'

function App() {

  return (
    <>
      <div className="flex flex-col justify-center items-center gap-y-5">
        <div className='text-center'>
          <h1> Hi, I am Troy Andrews </h1>
          <h2> A Full Stack Extroardinaire!</h2>
        </div>
        <div>
          <img className='rounded-full' src={headshotImg} alt="Professional Headshot" />
        </div>
        <button className='bg-blue-500 rounded-full px-8'> Start? </button>
      </div>
      <footer>
      </footer>
    </>
  )
}

export default App
