import { useEffect, useState } from 'react'
import { ScrollProvider, useScrollProgress } from './hooks/useScrollProgress.jsx'
import Nav from './components/Nav'
import Scene from './components/Scene'
import Sections from './components/Sections'
import { flavours } from './data/flavours'
import './App.css'

function Atmosphere() {
  const { progress } = useScrollProgress()
  const [pattern, setPattern] = useState(flavours[0].pattern)

  useEffect(() => {
    const index = Math.min(
      flavours.length - 1,
      Math.max(0, Math.floor(((progress - 0.34) / 0.38) * flavours.length)),
    )
    setPattern(flavours[index].pattern)
  }, [progress])

  return (
    <div
      className="atmosphere"
      aria-hidden="true"
      style={{ '--active-pattern': `url(${pattern})` }}
    >
      <div className="atmosphere__pattern" />
      <div className="atmosphere__glow atmosphere__glow--sun" />
      <div className="atmosphere__glow atmosphere__glow--ember" />
      <div className="atmosphere__grain" />
    </div>
  )
}

export default function App() {
  return (
    <ScrollProvider>
      <div className="app">
        <Atmosphere />
        <Scene />
        <Nav />
        <Sections />
      </div>
    </ScrollProvider>
  )
}
