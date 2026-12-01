import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { useScrollProgress } from '../hooks/useScrollProgress.jsx'
import { flavours } from '../data/flavours'

function clamp01(x) {
  return THREE.MathUtils.clamp(x, 0, 1)
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

function lerp(a, b, t) {
  return a + (b - a) * t
}

function sampleTimeline(timeline, progress) {
  const first = timeline[0]
  const last = timeline[timeline.length - 1]
  if (progress <= first.at) return first
  if (progress >= last.at) return last

  for (let i = 0; i < timeline.length - 1; i += 1) {
    const a = timeline[i]
    const b = timeline[i + 1]
    if (progress >= a.at && progress <= b.at) {
      const t = smoothstep(a.at, b.at, progress)
      return {
        x: lerp(a.x, b.x, t),
        y: lerp(a.y, b.y, t),
        z: lerp(a.z, b.z, t),
        rx: lerp(a.rx, b.rx, t),
        ry: lerp(a.ry, b.ry, t),
        rz: lerp(a.rz, b.rz, t),
        s: lerp(a.s, b.s, t),
        o: lerp(a.o, b.o, t),
      }
    }
  }
  return last
}

function pushUnique(frames, frame) {
  if (frames.length && Math.abs(frames[frames.length - 1].at - frame.at) < 0.001) {
    frames[frames.length - 1] = frame
  } else {
    frames.push(frame)
  }
}

function buildTimeline(index, mobile) {
  const n = flavours.length
  const focusAt = 0.38 + (index + 0.5) * (0.34 / n)
  const spread = index - (n - 1) / 2

  const hero = {
    at: 0,
    x: mobile ? 0.06 : 1.05,
    y: mobile ? 0.42 : 0.04,
    z: 0,
    rx: 0.05,
    ry: -0.26,
    rz: 0.015,
    s: mobile ? 0.78 : 1,
    o: index === 0 ? 1 : 0,
  }

  const origin = {
    at: 0.18,
    x: mobile ? 0.04 : -1.05,
    y: mobile ? 0.18 : 0.06,
    z: -0.12,
    rx: 0.03,
    ry: 0.32,
    rz: -0.015,
    s: mobile ? 0.72 : 0.9,
    o: index === 0 ? 1 : 0,
  }

  const park = {
    at: 0.3,
    x: mobile ? 0.04 : -1.05,
    y: 0.06,
    z: -1.8,
    rx: 0.05,
    ry: 0.2,
    rz: 0,
    s: 0.55,
    o: 0,
  }

  const before = {
    at: focusAt - 0.07,
    x: mobile ? -1.15 : -1.8,
    y: 0.1,
    z: -0.85,
    rx: 0.06,
    ry: 0.48,
    rz: 0.03,
    s: mobile ? 0.52 : 0.64,
    o: 0.4,
  }

  const focus = {
    at: focusAt,
    x: 0,
    y: mobile ? 0.12 : 0.04,
    z: 0.4,
    rx: 0.015,
    ry: -0.1,
    rz: 0,
    s: mobile ? 0.86 : 1.04,
    o: 1,
  }

  const after = {
    at: focusAt + 0.07,
    x: mobile ? 1.15 : 1.8,
    y: 0.1,
    z: -0.85,
    rx: 0.06,
    ry: -0.48,
    rz: -0.03,
    s: mobile ? 0.52 : 0.64,
    o: 0.35,
  }

  const end = {
    at: 0.72,
    x: spread * (mobile ? 0.35 : 0.55),
    y: 0.15,
    z: -1.6,
    rx: 0,
    ry: 0,
    rz: 0,
    s: mobile ? 0.35 : 0.42,
    o: 0,
  }

  const gone = {
    at: 1,
    x: spread * (mobile ? 0.35 : 0.55),
    y: 0.15,
    z: -2,
    rx: 0,
    ry: 0,
    rz: 0,
    s: mobile ? 0.3 : 0.35,
    o: 0,
  }

  const frames = []
  pushUnique(frames, hero)
  pushUnique(frames, origin)

  if (index === 0) {
    pushUnique(frames, {
      at: 0.32,
      x: mobile ? 0 : -0.2,
      y: 0.08,
      z: -0.25,
      rx: 0.03,
      ry: 0.05,
      rz: 0,
      s: mobile ? 0.74 : 0.92,
      o: 0.9,
    })
  } else {
    pushUnique(frames, park)
  }

  pushUnique(frames, before)
  pushUnique(frames, focus)
  pushUnique(frames, after)
  pushUnique(frames, end)
  pushUnique(frames, gone)
  return frames
}

function DriftParticles({ count = 48 }) {
  const points = useRef()
  const { progressRef } = useScrollProgress()

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 10
      arr[i * 3 + 1] = (Math.random() - 0.5) * 7
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5
    }
    return arr
  }, [count])

  useFrame(({ clock }, delta) => {
    if (!points.current) return
    const t = clock.elapsedTime
    const p = progressRef.current
    points.current.rotation.y = t * 0.03 + p * 0.4
    points.current.position.y = THREE.MathUtils.damp(
      points.current.position.y,
      -p * 0.22,
      2.5,
      delta,
    )
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#ffe08a"
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function OrbitRing({ radius = 2.2, color = '#ffd166', speed = 0.12, tilt = 0.4 }) {
  const ref = useRef()
  const { progressRef } = useScrollProgress()

  useFrame(({ clock }, delta) => {
    if (!ref.current) return
    const t = clock.elapsedTime
    const p = progressRef.current
    ref.current.rotation.z = t * speed
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, p * 0.55, 2, delta)
    ref.current.rotation.x = tilt
    if (ref.current.material) {
      const target = 0.18 + (1 - Math.abs(p - 0.45)) * 0.1
      ref.current.material.opacity = THREE.MathUtils.damp(
        ref.current.material.opacity,
        target,
        3,
        delta,
      )
    }
  })

  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.012, 10, 80]} />
      <meshBasicMaterial color={color} transparent opacity={0.24} depthWrite={false} />
    </mesh>
  )
}

function ProductPlane({ index, texture }) {
  const group = useRef()
  const matRef = useRef()
  const timelineRef = useRef(null)
  const mobileRef = useRef(null)
  const state = useRef({
    x: 0,
    y: 0,
    z: -2,
    rx: 0,
    ry: 0,
    rz: 0,
    s: 0.8,
    o: 0,
  })
  const { progressRef } = useScrollProgress()

  const aspect = texture.image ? texture.image.width / texture.image.height : 1.3
  const height = 2.2
  const width = height * aspect

  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8

  useFrame(({ clock }, delta) => {
    if (!group.current) return

    const mobile = window.innerWidth < 900
    if (mobileRef.current !== mobile) {
      mobileRef.current = mobile
      timelineRef.current = buildTimeline(index, mobile)
      if (state.current.o === 0 && index === 0) {
        Object.assign(state.current, timelineRef.current[0])
      }
    }

    const timeline = timelineRef.current
    if (!timeline) return

    const p = progressRef.current
    const t = clock.elapsedTime
    const target = sampleTimeline(timeline, p)
    const bob = Math.sin(t * 0.8 + index * 1.05) * 0.02
    const damp = 3.4
    const s = state.current

    s.x = THREE.MathUtils.damp(s.x, target.x, damp, delta)
    s.y = THREE.MathUtils.damp(s.y, target.y + bob, damp, delta)
    s.z = THREE.MathUtils.damp(s.z, target.z, damp, delta)
    s.rx = THREE.MathUtils.damp(s.rx, target.rx, damp, delta)
    s.ry = THREE.MathUtils.damp(s.ry, target.ry, damp, delta)
    s.rz = THREE.MathUtils.damp(s.rz, target.rz, damp, delta)
    s.s = THREE.MathUtils.damp(s.s, target.s, damp, delta)
    s.o = THREE.MathUtils.damp(s.o, target.o, 4.2, delta)

    group.current.position.set(s.x, s.y, s.z)
    group.current.rotation.set(s.rx, s.ry, s.rz)
    group.current.scale.setScalar(s.s)
    group.current.visible = s.o > 0.025
    group.current.renderOrder = index + Math.round(s.o * 8)

    if (matRef.current) matRef.current.opacity = s.o
  })

  return (
    <group ref={group}>
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial
          ref={matRef}
          map={texture}
          transparent
          opacity={0}
          toneMapped={false}
          depthWrite={false}
          side={THREE.FrontSide}
        />
      </mesh>
    </group>
  )
}

function ProductPlaneLazy({ index, url }) {
  const texture = useTexture(url)
  return <ProductPlane index={index} texture={texture} />
}

function ProductField() {
  const { progress } = useScrollProgress()
  // Hero needs the first cutout immediately; load the rest as flavours approach.
  const [readyCount, setReadyCount] = useState(1)

  useEffect(() => {
    if (progress >= 0.22) setReadyCount(flavours.length)
  }, [progress])

  return (
    <group>
      {flavours.slice(0, readyCount).map((flavour, index) => (
        <Suspense key={flavour.id} fallback={null}>
          <ProductPlaneLazy index={index} url={flavour.photo} />
        </Suspense>
      ))}
    </group>
  )
}

function RitualLineupLazy() {
  const group = useRef()
  const matRef = useRef()
  const state = useRef({ x: 0.8, y: -0.2, z: -1.5, rx: 0.05, ry: -0.15, s: 0.7, o: 0 })
  const { progressRef } = useScrollProgress()
  const texture = useTexture('/image/cutouts/ritual-lineup.webp')

  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8

  const aspect = texture.image ? texture.image.width / texture.image.height : 1.9
  const height = 1.55
  const width = height * aspect

  useFrame(({ clock }, delta) => {
    if (!group.current) return
    const p = progressRef.current
    const t = clock.elapsedTime
    const mobile = window.innerWidth < 900

    // Rise in through Ritual, hold, then ease out into Find
    const enter = smoothstep(0.62, 0.74, p)
    const hold = 1 - smoothstep(0.88, 0.98, p)
    const visibility = enter * hold

    const target = {
      x: mobile ? 0 : 0.95,
      y: mobile ? 0.35 : 0.12 + Math.sin(t * 0.7) * 0.03,
      z: mobile ? 0.15 : 0.05,
      rx: 0.04 + Math.sin(t * 0.5) * 0.015,
      ry: mobile ? -0.08 : -0.22,
      s: mobile ? 0.78 : 1.05,
      o: visibility,
    }

    const s = state.current
    const damp = 3.6
    s.x = THREE.MathUtils.damp(s.x, target.x, damp, delta)
    s.y = THREE.MathUtils.damp(s.y, target.y, damp, delta)
    s.z = THREE.MathUtils.damp(s.z, target.z, damp, delta)
    s.rx = THREE.MathUtils.damp(s.rx, target.rx, damp, delta)
    s.ry = THREE.MathUtils.damp(s.ry, target.ry, damp, delta)
    s.s = THREE.MathUtils.damp(s.s, target.s, damp, delta)
    s.o = THREE.MathUtils.damp(s.o, target.o, 4, delta)

    group.current.position.set(s.x, s.y, s.z)
    group.current.rotation.set(s.rx, s.ry, Math.sin(t * 0.4) * 0.02)
    group.current.scale.setScalar(s.s)
    group.current.visible = s.o > 0.03
    group.current.renderOrder = 20
    if (matRef.current) matRef.current.opacity = s.o
  })

  return (
    <group ref={group}>
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial
          ref={matRef}
          map={texture}
          transparent
          opacity={0}
          toneMapped={false}
          depthWrite={false}
          side={THREE.FrontSide}
        />
      </mesh>
    </group>
  )
}

function RitualLineup() {
  const { progress } = useScrollProgress()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (progress >= 0.52) setReady(true)
  }, [progress])

  if (!ready) return null
  return (
    <Suspense fallback={null}>
      <RitualLineupLazy />
    </Suspense>
  )
}

function CameraRig() {
  const { camera } = useThree()
  const { progressRef } = useScrollProgress()
  const look = useRef(new THREE.Vector3(0.55, 0.06, 0))

  useFrame((_, delta) => {
    const p = progressRef.current
    const mobile = window.innerWidth < 900

    const ritual = smoothstep(0.62, 0.76, p) * (1 - smoothstep(0.9, 0.99, p))
    const tx = mobile ? 0 : lerp(lerp(0.15, 0, smoothstep(0.12, 0.5, p)), 0.35, ritual)
    const ty = lerp(0.1, lerp(-0.04, 0.08, ritual), p)
    const tz = lerp(4.45, lerp(4.15, 4.6, ritual), smoothstep(0.25, 0.7, p))

    camera.position.x = THREE.MathUtils.damp(camera.position.x, tx, 2.4, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, ty, 2.4, delta)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, tz, 2.4, delta)

    const lx = mobile ? 0 : lerp(lerp(0.75, 0, smoothstep(0.12, 0.48, p)), 0.55, ritual)
    look.current.x = THREE.MathUtils.damp(look.current.x, lx, 2.4, delta)
    look.current.y = THREE.MathUtils.damp(look.current.y, lerp(0.06, 0.1, ritual), 2.4, delta)
    camera.lookAt(look.current.x, look.current.y, 0)
  })

  return null
}

function World() {
  return (
    <>
      <CameraRig />
      <ambientLight intensity={0.95} color="#ffe8c8" />
      <directionalLight position={[4, 5, 3]} intensity={1} color="#fff4dc" />
      <DriftParticles />
      <OrbitRing radius={2.55} color="#ffd166" speed={0.07} tilt={0.48} />
      <OrbitRing radius={1.85} color="#ff9f1c" speed={-0.05} tilt={-0.26} />
      <ProductField />
      <RitualLineup />
    </>
  )
}

export default function Scene() {
  return (
    <div className="canvas-wrap" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0.15, 0.1, 4.45], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%', display: 'block' }}
        resize={{ debounce: 0, scroll: false }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.toneMappingExposure = 1.08
        }}
      >
        <Suspense fallback={null}>
          <World />
        </Suspense>
      </Canvas>
    </div>
  )
}
