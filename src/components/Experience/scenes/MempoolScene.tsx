/* eslint-disable react-hooks/purity */
"use client"

import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { InstancedMesh } from "three"
import * as THREE from "three"

const CRYSTAL_COUNT = 250
const USER_TRANSACTION_INDEX = 0 // User's transaction is always at index 0 for easy access
const BOUNDS = { x: 12, y: 8, z: 15 }
const MIN_DISTANCE = 1.2

// Helper function to check distance between positions
const checkDistance = (pos1: number[], pos2: number[], minDist: number): boolean => {
  const dx = pos1[0] - pos2[0]
  const dy = pos1[1] - pos2[1]
  const dz = pos1[2] - pos2[2]
  return Math.sqrt(dx * dx + dy * dy + dz * dz) < minDist
}

const MempoolScene = () => {
  const crystalMeshRef = useRef<InstancedMesh>(null!)
  const ringMeshRef = useRef<InstancedMesh>(null!)

  const dummy = useMemo(() => new THREE.Object3D(), [])

  // Generate random positions for crystals
  const particles = useMemo(() => {
    const temp = []

    // First, set user's transaction at a prominent position
    temp.push({
      basePos: [0, 0, 5] as [number, number, number], // Center, closer to camera
      offset: 0,
      speed: 1.5, // Faster pulse for user's transaction
      rotationSpeed: {
        x: 0.1,
        y: 0.15,
        z: 0.05,
      },
    })

    // Generate remaining crystals with random positions
    for (let i = 1; i < CRYSTAL_COUNT; i++) {
      let position: [number, number, number]
      let attempts = 0
      const maxAttempts = 50

      // Try to find non-overlapping position
      do {
        position = [
          (Math.random() - 0.5) * BOUNDS.x * 2,
          (Math.random() - 0.5) * BOUNDS.y * 2,
          (Math.random() - 0.5) * BOUNDS.z * 2,
        ]
        attempts++
      } while (
        temp.some((p) => checkDistance(position, p.basePos, MIN_DISTANCE)) &&
        attempts < maxAttempts
      )

      temp.push({
        basePos: position,
        offset: Math.random() * Math.PI * 2,
        speed: 0.5 + Math.random() * 0.5,
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.2,
          y: (Math.random() - 0.5) * 0.2,
          z: (Math.random() - 0.5) * 0.2,
        },
      })
    }
    return temp
  }, [])

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime()

    particles.forEach((particle, i) => {
      const { basePos, offset, speed, rotationSpeed } = particle

      // User's transaction is larger and pulses faster
      const isUserTransaction = i === USER_TRANSACTION_INDEX
      const scaleMultiplier = isUserTransaction ? 1.8 : 1
      const pulseMultiplier = isUserTransaction ? 2.5 : 1

      // Add floating animation
      dummy.position.set(
        basePos[0],
        basePos[1] + Math.sin(time * speed * pulseMultiplier + offset) * 0.1,
        basePos[2],
      )

      // Rotation animation
      dummy.rotation.set(
        Math.sin(time * rotationSpeed.x + offset) * 0.5,
        time * rotationSpeed.y + offset,
        Math.cos(time * rotationSpeed.z + offset) * 0.5,
      )

      // Apply scale
      dummy.scale.set(scaleMultiplier, scaleMultiplier, scaleMultiplier)

      // Update crystal mesh
      dummy.updateMatrix()
      crystalMeshRef.current.setMatrixAt(i, dummy.matrix)

      // Ring mesh is slightly larger and rotates independently
      dummy.scale.set(scaleMultiplier * 1.2, scaleMultiplier * 1.2, scaleMultiplier * 1.2)
      dummy.rotation.y += time * 0.5 // Additional rotation for ring
      dummy.updateMatrix()
      ringMeshRef.current.setMatrixAt(i, dummy.matrix)
    })

    // Notify Three.js to update
    crystalMeshRef.current.instanceMatrix.needsUpdate = true
    ringMeshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <>
      {/* Main crystals */}
      <instancedMesh ref={crystalMeshRef} args={[null!, null!, CRYSTAL_COUNT]} castShadow>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial
          color="#909090"
          roughness={0.2}
          metalness={0.8}
          emissive="#afafaf"
          emissiveIntensity={0.2}
        />
      </instancedMesh>

      {/* Wireframe rings */}
      <instancedMesh ref={ringMeshRef} args={[null!, null!, CRYSTAL_COUNT]}>
        <icosahedronGeometry args={[0.35, 1]} />
        <meshBasicMaterial color="#003737" wireframe transparent opacity={0.3} />
      </instancedMesh>
    </>
  )
}

export default MempoolScene
