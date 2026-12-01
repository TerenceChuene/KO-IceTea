import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import Lenis from 'lenis'

const ScrollContext = createContext({
  progress: 0,
  velocity: 0,
})

export function ScrollProvider({ children }) {
  const [progress, setProgress] = useState(0)
  const [velocity, setVelocity] = useState(0)
  const progressRef = useRef(0)
  const velocityRef = useRef(0)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.25,
      wheelMultiplier: 0.9,
    })

    const onScroll = ({ progress: p, velocity: v }) => {
      progressRef.current = p
      velocityRef.current = v
      setProgress(p)
      setVelocity(v)
    }

    lenis.on('scroll', onScroll)

    let frame = 0
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])

  const value = useMemo(
    () => ({
      progress,
      velocity,
      progressRef,
      velocityRef,
    }),
    [progress, velocity],
  )

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>
}

export function useScrollProgress() {
  return useContext(ScrollContext)
}
