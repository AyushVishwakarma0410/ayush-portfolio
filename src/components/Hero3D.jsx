import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'

function OrbitalStructure() {
  const group = useRef(null)
  const core = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })

  // The canvas ignores the mouse, so track it on the window
  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame(() => {
    if (!group.current || !core.current) return

    group.current.rotation.y +=
      (mouse.current.x * 0.25 - group.current.rotation.y) * 0.025
    group.current.rotation.x +=
      (-mouse.current.y * 0.2 - group.current.rotation.x) * 0.025

    core.current.rotation.y += 0.003
    core.current.rotation.x += 0.001
  })

  return (
    <group ref={group} scale={1.15}>
      {/* Outer Wireframe */}
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.25}>
        <mesh ref={core}>
          <icosahedronGeometry args={[0.9, 2]} />
          <meshBasicMaterial
            color="#84cc16"
            wireframe
            transparent
            opacity={0.8}
            depthWrite={false}
          />
        </mesh>
      </Float>

      {/* Inner Core */}
      <mesh>
        <icosahedronGeometry args={[0.48, 2]} />
        <meshBasicMaterial
          color="#a3e635"
          transparent
          opacity={0.025}
          depthWrite={false}
        />
      </mesh>

      {/* Orbital Ring 1 */}
      <mesh rotation={[1.1, 0.3, 0.2]}>
        <torusGeometry args={[1.45, 0.009, 12, 120]} />
        <meshBasicMaterial color="#a3e635" transparent opacity={0.9} />
      </mesh>

      {/* Orbital Ring 2 */}
      <mesh rotation={[0.5, 1.1, 0.8]}>
        <torusGeometry args={[1.7, 0.006, 12, 120]} />
        <meshBasicMaterial color="#84cc16" transparent opacity={0.7} />
      </mesh>

      {/* Orbital Ring 3 */}
      <mesh rotation={[1.5, 0.2, 1.3]}>
        <torusGeometry args={[1.95, 0.004, 12, 120]} />
        <meshBasicMaterial color="#a3e635" transparent opacity={0.8} />
      </mesh>

      {/* Floating Particles */}
      <Sparkles
        count={120}
        scale={5}
        size={2.5}
        speed={0.3}
        color="#a3e635"
        opacity={0.75}
      />
    </group>
  )
}

function Hero3D() {
  return (
    <div className="pointer-events-none absolute -inset-[20%]">
      <Canvas
        camera={{ position: [0, 0, 8.12], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent', pointerEvents: 'none' }}
      >
        <OrbitalStructure />
      </Canvas>
    </div>
  )
}

export default Hero3D