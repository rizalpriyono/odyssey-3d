"use client"

import { useRef, useMemo, forwardRef, useLayoutEffect } from "react"
import { useFrame } from "@react-three/fiber"
import { Text } from "@react-three/drei"
import * as THREE from "three"
import gsap from "gsap"

interface SignatureSceneProps {
  innerRingRef?: React.RefObject<THREE.Group | null>
  outerRingRef?: React.RefObject<THREE.Group | null>
}

const SignatureScene = forwardRef<THREE.Group, SignatureSceneProps>(({ innerRingRef, outerRingRef }, ref) => {
  const defaultInnerRingRef = useRef<THREE.Group>(null)
  const defaultOuterRingRef = useRef<THREE.Group>(null)

  // Use provided ref or fall back to local ref
  const innerRing = innerRingRef || defaultInnerRingRef
  const outerRing = outerRingRef || defaultOuterRingRef

  // Create inner ring with 24 binary digits
  const innerBinaries = useMemo(() => {
    const digits = []
    const radius = 2.5
    const count = 24

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      // Use deterministic pattern based on index instead of random
      const char = i % 2 === 0 ? "1" : "0"
      digits.push({
        char,
        position: [Math.cos(angle) * radius, Math.sin(angle) * radius, 0],
        rotation: [0, 0, -angle + Math.PI / 2],
      })
    }
    return digits
  }, [])

  // Create outer ring with 32 binary digits
  const outerBinaries = useMemo(() => {
    const digits = []
    const radius = 3.5
    const count = 32

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      // Use deterministic pattern based on index instead of random
      const char = i % 3 === 0 ? "1" : "0"
      digits.push({
        char,
        position: [Math.cos(angle) * radius, Math.sin(angle) * radius, 0],
        rotation: [0, 0, -angle + Math.PI / 2],
      })
    }
    return digits
  }, [])

  // Rotation animation for both rings
  useFrame(({ clock }) => {
    const time = clock.getElapsedTime()

    if (innerRing.current) {
      // Clockwise rotation with subtle tilt oscillation
      innerRing.current.rotation.z = time * 0.3
      innerRing.current.rotation.x = Math.sin(time * 0.5) * 0.15
      innerRing.current.rotation.y = Math.sin(time * 0.5) * 3
    }

    if (outerRing.current) {
      // Counter-clockwise rotation with opposite tilt
      outerRing.current.rotation.z = -time * 0.2
      outerRing.current.rotation.x = Math.cos(time * 0.4) * 0.1
      outerRing.current.rotation.y = Math.cos(time * 0.5) * 3
    }
  })

  return (
    <group ref={ref}>
      {/* Inner Ring - 24 binary digits, closer to crystal */}
      <group ref={innerRing} position={[0, 0, 0]}>
        {innerBinaries.map((binary, i) => (
          <Text
            key={`inner-${i}`}
            position={binary.position as [number, number, number]}
            rotation={binary.rotation as [number, number, number]}
            fontSize={0.4}
            color="#000000"
            anchorX="center"
            anchorY="middle"
            font="/fonts/Figtree-Bold.ttf"
          >
            {binary.char}
            <meshStandardMaterial color="#000000" emissive="#000000" emissiveIntensity={2} side={THREE.DoubleSide} />
          </Text>
        ))}
      </group>

      {/* Outer Ring - 32 binary digits, further from crystal */}
      <group ref={outerRing} position={[0, 0, 0]}>
        {outerBinaries.map((binary, i) => (
          <Text
            key={`outer-${i}`}
            position={binary.position as [number, number, number]}
            rotation={binary.rotation as [number, number, number]}
            fontSize={0.4}
            color="#000000"
            anchorX="center"
            anchorY="middle"
            font="/fonts/Figtree-Bold.ttf"
          >
            {binary.char}
            <meshStandardMaterial color="#000000" emissive="#000000" emissiveIntensity={2} side={THREE.DoubleSide} />
          </Text>
        ))}
      </group>
    </group>
  )
})

SignatureScene.displayName = "SignatureScene"

export default SignatureScene
