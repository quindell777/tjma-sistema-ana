import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useState, useMemo, useRef } from 'react'
import * as THREE from 'three'

/**
 * Balança da justiça modelada só com primitivas do three.js — nenhum arquivo .glb é baixado.
 * O travessão balança devagar e inclina na direção do cursor; os pratos ficam sempre na vertical.
 */

const BEAM_Y = 2.55
const ARM = 1.35
const PAN_DROP = 1.25

/** Haste fina entre dois pontos (correntes do prato). */
function Rod({ from, to, material }: { from: THREE.Vector3; to: THREE.Vector3; material: THREE.Material }) {
  const { position, quaternion, length } = useMemo(() => {
    const dir = new THREE.Vector3().subVectors(to, from)
    const len = dir.length()
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize())
    return { position: from.clone().add(dir.multiplyScalar(0.5)), quaternion: q, length: len }
  }, [from, to])
  return (
    <mesh position={position} quaternion={quaternion} material={material}>
      <cylinderGeometry args={[0.008, 0.008, length, 8]} />
    </mesh>
  )
}

/** Prato em forma de tigela (LatheGeometry) pendurado por três hastes. */
function Pan({ metal, accent }: { metal: THREE.Material; accent: THREE.Material }) {
  const bowl = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.28, 0.01),
      new THREE.Vector2(0.44, 0.06),
      new THREE.Vector2(0.52, 0.16),
      new THREE.Vector2(0.53, 0.18),
    ]
    return new THREE.LatheGeometry(pts, 64)
  }, [])
  const rim = 0.5
  const top = new THREE.Vector3(0, 0, 0)
  const anchors = [0, 1, 2].map((i) => {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6
    return new THREE.Vector3(Math.cos(a) * rim, -PAN_DROP + 0.18, Math.sin(a) * rim)
  })
  return (
    <group>
      <mesh position={[0, 0.02, 0]} material={metal}>
        <sphereGeometry args={[0.045, 16, 16]} />
      </mesh>
      {anchors.map((a, i) => (
        <Rod key={i} from={top} to={a} material={metal} />
      ))}
      <mesh geometry={bowl} position={[0, -PAN_DROP, 0]} material={accent} />
    </group>
  )
}

function Scale({ reduced }: { reduced: boolean }) {
  const beam = useRef<THREE.Group>(null)
  const left = useRef<THREE.Group>(null)
  const right = useRef<THREE.Group>(null)

  const metal = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#dbe6f0', metalness: 1, roughness: 0.22 }),
    [],
  )
  const accent = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#4cb3e8', metalness: 0.85, roughness: 0.2, side: THREE.DoubleSide }),
    [],
  )
  const base = useMemo(() => new THREE.MeshStandardMaterial({ color: '#1d6fb8', metalness: 0.7, roughness: 0.3 }), [])

  useFrame(({ pointer, clock }) => {
    if (!beam.current) return
    const sway = reduced ? 0 : Math.sin(clock.elapsedTime * 0.7) * 0.06
    const target = reduced ? 0 : sway + pointer.x * -0.12
    beam.current.rotation.z += (target - beam.current.rotation.z) * 0.05
    // pratos compensam a rotação para ficar sempre na vertical
    const tilt = beam.current.rotation.z
    if (left.current) left.current.rotation.z = -tilt
    if (right.current) right.current.rotation.z = -tilt
  })

  return (
    <group position={[0, -0.75, 0]}>
      {/* Base em degraus */}
      <mesh position={[0, 0.06, 0]} material={base}>
        <cylinderGeometry args={[1.05, 1.15, 0.12, 64]} />
      </mesh>
      <mesh position={[0, 0.18, 0]} material={base}>
        <cylinderGeometry args={[0.7, 0.8, 0.12, 64]} />
      </mesh>
      <mesh position={[0, 0.27, 0]} material={metal}>
        <cylinderGeometry args={[0.32, 0.4, 0.06, 48]} />
      </mesh>
      {/* Coluna */}
      <mesh position={[0, 1.4, 0]} material={metal}>
        <cylinderGeometry args={[0.055, 0.08, 2.3, 32]} />
      </mesh>
      {/* Remate */}
      <mesh position={[0, BEAM_Y + 0.28, 0]} material={accent}>
        <sphereGeometry args={[0.13, 32, 32]} />
      </mesh>
      <mesh position={[0, BEAM_Y + 0.08, 0]} material={metal}>
        <coneGeometry args={[0.1, 0.22, 32]} />
      </mesh>

      {/* Travessão + pratos */}
      <group ref={beam} position={[0, BEAM_Y, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={metal}>
          <cylinderGeometry args={[0.035, 0.035, ARM * 2, 24]} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * ARM, 0, 0]} material={accent}>
            <sphereGeometry args={[0.06, 20, 20]} />
          </mesh>
        ))}
        <group ref={left} position={[-ARM, 0, 0]}>
          <Pan metal={metal} accent={accent} />
        </group>
        <group ref={right} position={[ARM, 0, 0]}>
          <Pan metal={metal} accent={accent} />
        </group>
      </group>
    </group>
  )
}

export default function JusticeScaleScene({ reduced }: { reduced: boolean }) {
  const [ready, setReady] = useState(false)
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.9, 9.5], fov: 38 }}
      gl={{ alpha: true, antialias: true }}
      frameloop={reduced ? 'demand' : 'always'}
      onCreated={() => requestAnimationFrame(() => setReady(true))}
      style={{ background: 'transparent', opacity: ready ? 1 : 0, transition: 'opacity 600ms ease-out' }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} position={[0, 5, 2]} scale={[8, 2, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 1]} scale={[2, 6, 1]} color="#bfe3fb" />
        <Lightformer form="rect" intensity={1.5} position={[5, 0, 1]} scale={[2, 6, 1]} color="#4cb3e8" />
        <Lightformer form="circle" intensity={1} position={[0, -4, 3]} scale={4} color="#1d6fb8" />
      </Environment>
      <Float speed={reduced ? 0 : 1.2} rotationIntensity={reduced ? 0 : 0.15} floatIntensity={reduced ? 0 : 0.35}>
        <Scale reduced={reduced} />
      </Float>
      <ContactShadows position={[0, -0.76, 0]} opacity={0.45} scale={6} blur={2.6} far={2} color="#0b2a40" />
    </Canvas>
  )
}
