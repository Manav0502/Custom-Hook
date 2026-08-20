import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './Card'

function App() {

  return (
    <>
      <h1 className='title'>Photos</h1>
      <div className="card-container">
        <Card color="red"/>
        <Card color="blue"/>
        <Card color="green"/>
        <Card color="yellow"/>
        <Card color="orange"/>
        <Card color="purple"/>
        <Card color="pink"/>
        <Card color="brown"/>
        <Card color="gray"/>
      </div>
    </>
  )
}

export default App
