"use client"

import { useLayoutEffect, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Icosahedron, Text } from "@react-three/drei"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import * as THREE from "three"
import gsap from "gsap"

export default function InitiationScene() {
  const crystalRef = useRef<THREE.Mesh>(null!)
  const ringCrystalRef = useRef<THREE.Mesh>(null!)
  const textBehindRef = useRef<THREE.Mesh>(null!)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      if (textBehindRef.current) {
        ;(textBehindRef.current as any).material.transparent = true
      }

      tl.fromTo(
        textBehindRef.current!.position,
        { y: 8 },
        { y: 1.1, duration: 1.5, delay: 1.5, ease: "expo.out" },
        "-=1",
      )
    })

    return () => ctx.revert() // Cleanup
  }, [])

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime()

    if (crystalRef.current) {
      // Pulse animation: scale oscillates between 0.9 and 1.1
      const pulse = 1 + Math.sin(time * 2) * 0.1
      crystalRef.current.scale.set(pulse, pulse, pulse)

      // Slow rotation on Y-axis
      crystalRef.current.rotation.y = time * 0.3
      crystalRef.current.rotation.x = Math.sin(time * 0.5) * 0.1
    }

    ringCrystalRef.current!.rotation.y += 0.01
  })

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".the-initiation-section",
        start: "top top",
        end: "90% top",
        scrub: 1,
      },
    })

    // Saat scroll, text belakang menghilang ke atas
    tl.to(textBehindRef.current!.position, { y: 7, opacity: 0 }, 0)

    tl.to(crystalRef.current!.position, { x: 1.5, z: 1 }, 0)
    tl.to(ringCrystalRef.current!.position, { x: 1.5, z: 1 }, 0)
    tl.to(crystalRef.current!.rotation, { y: 6 }, 0) // Putar box

    // Animate ring emerging from crystal (scale from 0 to 1)
    tl.to(ringCrystalRef.current!.scale, { x: 1, y: 1, z: 1 }, 0)
    tl.to(ringCrystalRef.current!.material, { opacity: 0.1 }, 0)

    const timeline2to3 = gsap.timeline({
      scrollTrigger: {
        trigger: ".the-signature-section",
        start: "10% top",
        end: "bottom top",
        scrub: 1,
      },
    })

    const blueColor = new THREE.Color("#68a8dc")
    const lightBlueColor = new THREE.Color("#56d3c3")
    const cyanColor = new THREE.Color("#003363")

    const crystalMaterial = crystalRef.current!.material as THREE.MeshStandardMaterial
    const ringMaterial = ringCrystalRef.current!.material as THREE.MeshBasicMaterial

    timeline2to3.to(crystalRef.current!.position, { y: -22, z: -10, x: 0, ease: "expo.inOut" }, 0)
    timeline2to3
      .to(ringCrystalRef.current!.position, { y: -22, z: -10, x: 0, ease: "expo.inOut" }, 0)
      .to(crystalMaterial.color, { r: blueColor.r, g: blueColor.g, b: blueColor.b }, 0)
      .to(crystalMaterial.emissive, { r: lightBlueColor.r, g: lightBlueColor.g, b: lightBlueColor.b }, 0)
      .to(ringMaterial.color, { r: cyanColor.r, g: cyanColor.g, b: cyanColor.b }, 0)

    const timeline3to4 = gsap.timeline({
      scrollTrigger: {
        trigger: ".the-broadcast-section",
        start: "bottom center",
        end: "bottom top",
        scrub: 1,
      },
    })

    timeline3to4.to(crystalRef.current!.position, { y: -22, z: 10, x: 0 }, 0)
    timeline3to4.to(ringCrystalRef.current!.position, { y: -22, z: 10, x: 0 }, 0)

    const timeline4to5_1 = gsap.timeline({
      scrollTrigger: {
        trigger: ".the-finality-section",
        start: "top 80%",
        end: "top 20%",
        scrub: 1,
      },
    })

    timeline4to5_1.to(crystalRef.current!.position, { z: 18, x: 0 }, 0)
    timeline4to5_1.to(ringCrystalRef.current!.position, { z: 18, x: 0 }, 0)
    timeline4to5_1.to(ringCrystalRef.current!.scale, { z: 0, x: 0, y: 0 }, 0)
    timeline4to5_1.to(crystalRef.current!.scale, { z: 0.2, x: 0.2, y: 0.2 }, 0)
  }, [])

  return (
    <>
      <Text
        ref={textBehindRef}
        position={[0, 1.1, -1]}
        fontSize={1.5}
        color="#000000"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Figtree-Bold.ttf"
        letterSpacing={0.02}
        lineHeight={1}
        maxWidth={10}
        textAlign="center"
      >
        BLOCKPATH
      </Text>
      {/* Main crystal */}
      <Icosahedron ref={crystalRef} args={[1, 1]} position={[0, 0, 0]} castShadow>
        <meshStandardMaterial
          color="#909090"
          roughness={0.2}
          metalness={0.8}
          emissive="#afafaf"
          emissiveIntensity={0.2}
          opacity={0.1}
        />
      </Icosahedron>

      {/* Outer wireframe for visual interest */}
      <Icosahedron args={[1.2, 1]} position={[0, 0, 0]} ref={ringCrystalRef}>
        <meshBasicMaterial color="#003737" wireframe transparent opacity={0.3} />
      </Icosahedron>
    </>
  )
}
