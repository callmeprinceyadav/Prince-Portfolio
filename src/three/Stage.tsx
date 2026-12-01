import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { store } from '../store'

/**
 * Hero visual: a glass ring that frames the portrait (the photo itself is HTML on top),
 * with glossy shapes drifting around it. Transparent canvas, so it sits on the page texture.
 */
const C = { magenta: '#c33fd6', violet: '#6d5dfc', teal: '#18b3a3', amber: '#f2a33a', ink: '#24212b' }

function Ring() {
  const ref = useRef<THREE.Mesh>(null!)
  const orbit = useRef<THREE.Mesh>(null!)
  useFrame((st, dt) => {
    const k = store.reducedMotion ? 0.15 : 1
    ref.current.rotation.z += dt * 0.12 * k
    orbit.current.rotation.z -= dt * 0.25 * k
    orbit.current.rotation.x = 1.15 + Math.sin(st.clock.elapsedTime * 0.5) * 0.08
  })
  return (
    <group>
      <mesh ref={ref}>
        <torusGeometry args={[2.05, 0.2, 64, 220]} />
        <meshPhysicalMaterial color="#ffffff" transmission={1} thickness={0.9} roughness={0.08} ior={1.45} clearcoat={1} attenuationColor={C.violet} attenuationDistance={2.4} />
      </mesh>
      {/* thin orbit line, tilted like a planet ring */}
      <mesh ref={orbit} rotation={[1.15, 0.35, 0]}>
        <torusGeometry args={[2.75, 0.018, 16, 260]} />
        <meshStandardMaterial color={C.magenta} emissive={C.magenta} emissiveIntensity={0.35} roughness={0.3} />
      </mesh>
    </group>
  )
}

type Shape = { kind: 'cube' | 'ball' | 'ico' | 'oct' | 'torus' | 'capsule'; p: [number, number, number]; s: number; c: string; speed: number }
const SHAPES: Shape[] = [
  { kind: 'cube', p: [-2.6, 1.6, 0.4], s: 0.55, c: C.violet, speed: 1.2 },
  { kind: 'ball', p: [2.5, 1.9, -0.2], s: 0.38, c: C.amber, speed: 1.6 },
  { kind: 'ico', p: [2.85, -1.2, 0.6], s: 0.48, c: C.teal, speed: 1.1 },
  { kind: 'torus', p: [-2.75, -1.45, 0.2], s: 0.42, c: C.magenta, speed: 1.4 },
  { kind: 'oct', p: [0.2, 2.85, -0.6], s: 0.36, c: C.ink, speed: 1.8 },
  { kind: 'capsule', p: [-0.6, -2.75, 0.5], s: 0.3, c: C.teal, speed: 1.3 },
  { kind: 'ball', p: [-3.3, 0.2, -1.2], s: 0.2, c: C.magenta, speed: 2 },
  { kind: 'cube', p: [3.3, 0.45, -1], s: 0.26, c: C.amber, speed: 1.7 },
]

function ShapeMesh({ sh }: { sh: Shape }) {
  const spin = useRef<THREE.Group>(null!)
  useFrame((_, dt) => {
    if (store.reducedMotion) return
    spin.current.rotation.x += dt * 0.3 * sh.speed
    spin.current.rotation.y += dt * 0.4 * sh.speed
  })
  const mat = <meshPhysicalMaterial color={sh.c} roughness={0.22} clearcoat={1} clearcoatRoughness={0.12} sheen={0.4} sheenColor="#ffffff" />
  return (
    <Float speed={store.reducedMotion ? 0 : sh.speed} rotationIntensity={0.4} floatIntensity={0.9} position={sh.p}>
      <group ref={spin} scale={sh.s}>
        {sh.kind === 'cube' ? (
          <RoundedBox args={[1.4, 1.4, 1.4]} radius={0.22} smoothness={5}>
            {mat}
          </RoundedBox>
        ) : (
          <mesh rotation={sh.kind === 'capsule' ? [0, 0, 0.8] : [0, 0, 0]}>
            {sh.kind === 'ball' && <sphereGeometry args={[1, 48, 48]} />}
            {sh.kind === 'ico' && <icosahedronGeometry args={[1, 0]} />}
            {sh.kind === 'oct' && <octahedronGeometry args={[1, 0]} />}
            {sh.kind === 'torus' && <torusGeometry args={[0.8, 0.34, 32, 80]} />}
            {sh.kind === 'capsule' && <capsuleGeometry args={[0.55, 1.2, 12, 32]} />}
            {mat}
          </mesh>
        )}
      </group>
    </Float>
  )
}

function Rig() {
  const g = useRef<THREE.Group>(null!)
  const v = useMemo(() => new THREE.Vector2(), [])
  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05)
    const m = store.reducedMotion ? 0.2 : 1
    v.set(store.mouse.x, store.mouse.y)
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, v.x * 0.35 * m, 3, dt)
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -v.y * 0.25 * m, 3, dt)
    g.current.scale.setScalar(THREE.MathUtils.damp(g.current.scale.x, 0.8 + 0.2 * store.intro, 4, dt))
  })
  return (
    <group ref={g} scale={0.8}>
      <Ring />
      {SHAPES.slice(0, store.mobile ? 6 : SHAPES.length).map((sh, i) => (
        <ShapeMesh key={i} sh={sh} />
      ))}
    </group>
  )
}

export default function Stage({ active }: { active: boolean }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, store.mobile ? 1.5 : 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 9.5], fov: 40 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
      }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 5, 5]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#f3d6ff" position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#cff6ef" position={[6, 0, 2]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} />
        <Lightformer form="ring" intensity={1} color="#ffe2b8" position={[0, -4, -4]} scale={4} />
      </Environment>
      <Rig />
      <ContactShadows position={[0, -3.3, 0]} opacity={0.3} scale={12} blur={2.6} far={6} resolution={256} color="#3a2a4a" />
    </Canvas>
  )
}
