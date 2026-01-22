"use client"

import { useRef, useMemo, forwardRef, useLayoutEffect } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import gsap from "gsap"

interface ConsensusSceneProps {
  laser1Ref?: React.RefObject<THREE.Mesh | null>
  laser2Ref?: React.RefObject<THREE.Mesh | null>
}

// Pillar configuration - triangular formation around crystal
const PILLARS = [
  { id: 1, position: [-5, 0, -3] as [number, number, number], color: "#00d4ff" }, // Cyan
  { id: 2, position: [5, 0, -3] as [number, number, number], color: "#ff00ff" }, // Magenta
]

const PILLAR_HEIGHT = 10
const PILLAR_RADIUS = 0.8

// Network mesh component connecting two pillars
const NetworkMesh = ({
  pillar1Pos,
  pillar2Pos,
}: {
  pillar1Pos: [number, number, number]
  pillar2Pos: [number, number, number]
}) => {
  const meshRef = useRef<THREE.Group>(null)

  const lines: [THREE.Vector3, THREE.Vector3][] = useMemo(() => {
    const linesArray: [THREE.Vector3, THREE.Vector3][] = []
    const segmentsVertical = 8

    // Create horizontal lines to form a mesh/net
    for (let i = 0; i <= segmentsVertical; i++) {
      const t = i / segmentsVertical
      const y = -PILLAR_HEIGHT / 2 + t * PILLAR_HEIGHT

      // Horizontal lines connecting the two pillars
      const point1 = new THREE.Vector3(pillar1Pos[0], y, pillar1Pos[2])
      const point2 = new THREE.Vector3(pillar2Pos[0], y, pillar2Pos[2])
      linesArray.push([point1, point2])
    }

    // Diagonal/cross lines for mesh effect
    for (let i = 0; i < segmentsVertical; i++) {
      const t = i / segmentsVertical
      const nextT = (i + 1) / segmentsVertical

      const y1 = -PILLAR_HEIGHT / 2 + t * PILLAR_HEIGHT
      const y2 = -PILLAR_HEIGHT / 2 + nextT * PILLAR_HEIGHT

      // Create cross pattern
      const p1 = new THREE.Vector3(pillar1Pos[0], y1, pillar1Pos[2])
      const p2 = new THREE.Vector3(pillar2Pos[0], y2, pillar2Pos[2])
      const p3 = new THREE.Vector3(pillar2Pos[0], y1, pillar2Pos[2])
      const p4 = new THREE.Vector3(pillar1Pos[0], y2, pillar1Pos[2])

      linesArray.push([p1, p2])
      linesArray.push([p3, p4])
    }

    return linesArray
  }, [pillar1Pos, pillar2Pos])

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.children.forEach((child, i) => {
        if (child.type === "Line") {
          const line = child as THREE.Line
          const material = line.material as THREE.LineBasicMaterial
          // Pulsing glow effect
          const pulse = 1 + Math.sin(time * 3 + i * 0.1) * 0.3
          material.opacity = pulse
        }
      })
    }
  })

  return (
    <group ref={meshRef}>
      {lines.map((line, i) => {
        const points = new Float32Array([...line[0].toArray(), ...line[1].toArray()])
        return (
          <line key={`mesh-${i}`}>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[points, 3]} />
            </bufferGeometry>
            <lineBasicMaterial color="#ff0000" transparent opacity={1} linewidth={100} />
          </line>
        )
      })}
    </group>
  )
}

// Validator Pillar Component with hexagonal tech design
const ValidatorPillar = ({ position, accentColor }: { position: [number, number, number]; accentColor: string }) => {
  const pillarRef = useRef<THREE.Group>(null)
  const glowStripRefs = useRef<THREE.Mesh[]>([])

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime()

    // Subtle pulse on glow strips
    glowStripRefs.current.forEach((strip, i) => {
      if (strip.material) {
        const material = strip.material as THREE.MeshStandardMaterial
        const pulse = 0.5 + Math.sin(time * 2 + i) * 0.3
        material.emissiveIntensity = pulse
      }
    })

    // Subtle hovering animation
    if (pillarRef.current) {
      pillarRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.1
    }
  })

  return (
    <group ref={pillarRef} position={position}>
      {/* Main hexagonal pillar */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[PILLAR_RADIUS, PILLAR_RADIUS, PILLAR_HEIGHT, 6]} />
        <meshStandardMaterial
          color="#1a1a2e"
          roughness={0.3}
          metalness={0.9}
          emissive="#0a0a15"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Circuit pattern - horizontal rings */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={`ring-${i}`} position={[0, -PILLAR_HEIGHT / 2 + (i + 1) * (PILLAR_HEIGHT / 6), 0]}>
          <torusGeometry args={[PILLAR_RADIUS + 0.02, 0.03, 8, 6]} />
          <meshStandardMaterial color="#2a2a4e" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}

      {/* Vertical tech lines */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2
        return (
          <mesh key={`line-${i}`} position={[Math.cos(angle) * PILLAR_RADIUS, 0, Math.sin(angle) * PILLAR_RADIUS]}>
            <boxGeometry args={[0.05, PILLAR_HEIGHT, 0.05]} />
            <meshStandardMaterial color="#252550" metalness={0.7} roughness={0.3} />
          </mesh>
        )
      })}

      {/* Top emitter ring */}
      <mesh position={[0, PILLAR_HEIGHT / 2, 0]}>
        <cylinderGeometry args={[PILLAR_RADIUS * 0.6, PILLAR_RADIUS * 0.8, 0.2, 6]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
    </group>
  )
}

const ConsensusScene = () => {
  return (
    <group>
      {/* Network mesh connecting the two pillars */}
      <NetworkMesh pillar1Pos={PILLARS[0].position} pillar2Pos={PILLARS[1].position} />

      {/* Render 2 validator pillars */}
      {PILLARS.map((pillar) => (
        <ValidatorPillar key={pillar.id} position={pillar.position} accentColor={pillar.color} />
      ))}
    </group>
  )
}

ConsensusScene.displayName = "ConsensusScene"

export default ConsensusScene
