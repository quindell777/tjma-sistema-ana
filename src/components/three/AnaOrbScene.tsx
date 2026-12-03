import { Environment, Float, Lightformer, MeshDistortMaterial } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useState, useRef, type ComponentRef } from 'react'
import * as THREE from 'three'
import { brandColor } from './support'

export type AnaState = 'idle' | 'thinking' | 'responding'

/** Parâmetros por estado — o 3D é o sinal de "estou pensando", não decoração. */
const TARGET: Record<AnaState, { distort: number; speed: number; spin: number; glow: number; scale: number }> = {
  idle: { distort: 0.28, speed: 1.4, spin: 0.15, glow: 0.05, scale: 1 },
  thinking: { distort: 0.5, speed: 4.5, spin: 1.6, glow: 0.35, scale: 0.94 },
  responding: { distort: 0.18, speed: 2, spin: 0.4, glow: 0.2, scale: 1.08 },
}

function Orb({ state, reduced }: { state: AnaState; reduced: boolean }) {
  const mesh = useRef<THREE.Mesh>(null)
  const ring = useRef<THREE.Mesh>(null)
  // MeshDistortMaterial expõe distort/speed como propriedades mutáveis.
  const mat = useRef<ComponentRef<typeof MeshDistortMaterial>>(null)
  const ringMat = useRef<THREE.MeshStandardMaterial>(null)
  const current = useRef({ ...TARGET.idle, time: 0 })

  useFrame((_, dt) => {
    const t = TARGET[state]
    const c = current.current
    const k = Math.min(1, dt * 3)
    c.distort += (t.distort - c.distort) * k
    c.speed += (t.speed - c.speed) * k
    c.spin += (t.spin - c.spin) * k
    c.glow += (t.glow - c.glow) * k
    c.scale += (t.scale - c.scale) * k
    // Tempo acumulado próprio: mudar a velocidade não causa salto na forma.
    // (Este useFrame roda depois do interno do drei, então sobrescreve o `time` dele.)
    if (!reduced) c.time += dt * c.speed
    if (mat.current) {
      mat.current.distort = reduced ? 0.2 : c.distort
      mat.current.time = c.time
      mat.current.emissiveIntensity = c.glow
    }
    if (mesh.current) {
      if (!reduced) mesh.current.rotation.y += dt * c.spin * 0.5
      mesh.current.scale.setScalar(c.scale)
    }
    if (ring.current && !reduced) {
      ring.current.rotation.z += dt * c.spin
      ring.current.rotation.x = Math.PI / 2.4 + Math.sin(performance.now() / 1600) * 0.08
    }
    if (ringMat.current) ringMat.current.emissiveIntensity = 0.2 + c.glow * 2
  })

  const blue = brandColor('--color-brand-500', '#1a8ad5')
  const sky = brandColor('--color-sky-400', '#4cb3e8')

  return (
    <Float speed={reduced ? 0 : 1.6} rotationIntensity={0.25} floatIntensity={0.6}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1, 48]} />
        <MeshDistortMaterial
          ref={mat}
          color={blue}
          emissive={sky}
          emissiveIntensity={0.05}
          roughness={0.12}
          metalness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.1}
          distort={0.28}
          speed={1.4}
        />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.55, 0.012, 16, 160]} />
        <meshStandardMaterial ref={ringMat} color={sky} emissive={sky} emissiveIntensity={0.2} roughness={0.3} />
      </mesh>
    </Float>
  )
}

/** Cena WebGL da ANA. Carregada sob demanda (React.lazy) para não pesar as outras páginas. */
export default function AnaOrbScene({ state, reduced }: { state: AnaState; reduced: boolean }) {
  const [ready, setReady] = useState(false)
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 4.4], fov: 40 }}
      gl={{ alpha: true, antialias: true }}
      frameloop={reduced ? 'demand' : 'always'}
      onCreated={() => requestAnimationFrame(() => setReady(true))}
      style={{ background: 'transparent', opacity: ready ? 1 : 0, transition: 'opacity 600ms ease-out' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      {/* Ambiente de reflexo feito só com Lightformers — nada é baixado da internet. */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[6, 2, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={2} position={[-4, 0, 2]} scale={3} color="#bfe3fb" />
        <Lightformer form="rect" intensity={1.5} position={[4, -2, 2]} scale={[3, 3, 1]} color="#1d6fb8" />
      </Environment>
      <Orb state={state} reduced={reduced} />
    </Canvas>
  )
}
