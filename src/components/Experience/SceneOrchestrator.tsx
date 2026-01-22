"use client"

import { useRef, useLayoutEffect } from "react"
import { PerspectiveCamera, Environment } from "@react-three/drei"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import * as THREE from "three"

import InitiationScene from "./scenes/InitiationScene"
import SignatureScene from "./scenes/SignatureScene"
import MempoolScene from "./scenes/MempoolScene"
import ConsensusScene from "./scenes/ConsensusScene"
import { time } from "console"
import FinalityScene from "./scenes/FinalityScene"

export default function SceneOrchestrator() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null!)
  const initiationRef = useRef<THREE.Group>(null)
  const signatureRef = useRef<THREE.Group>(null)
  const mempoolRef = useRef<THREE.Group>(null)
  const consensusRef = useRef<THREE.Group>(null)

  // Get refs to signature ring groups
  const signatureInnerRingRef = useRef<THREE.Group>(null)
  const signatureOuterRingRef = useRef<THREE.Group>(null)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Scene 1 → Scene 2 transition
    const timeline1to2 = gsap.timeline({
      scrollTrigger: {
        trigger: ".the-initiation-section",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    })

    // Animate signature scene emerging from background
    timeline1to2.to(signatureRef.current!.position, { z: 0, duration: 1 }, 0)

    // Animate binary rings emerging from crystal (scale from 0 to 1)
    if (signatureInnerRingRef.current) {
      gsap.set(signatureInnerRingRef.current.scale, { x: 0, y: 0, z: 0 })
      gsap.set(signatureInnerRingRef.current.position, { x: 1, y: 0, z: 0.5 })
      timeline1to2.to(signatureInnerRingRef.current.position, { x: 1.5, y: 0, z: 1, duration: 0.8 }, 0.2)
      timeline1to2.to(signatureInnerRingRef.current.scale, { x: 0.5, y: 0.5, z: 0.5, duration: 0.8 }, 0.2)
    }

    if (signatureOuterRingRef.current) {
      gsap.set(signatureOuterRingRef.current.scale, { x: 0, y: 0, z: 0 })
      gsap.set(signatureOuterRingRef.current.position, { x: 1, y: 0, z: 0.5 })
      timeline1to2.to(signatureOuterRingRef.current.position, { x: 1.5, y: 0, z: 1, duration: 0.8 }, 0.4)
      timeline1to2.to(signatureOuterRingRef.current.scale, { x: 0.45, y: 0.45, z: 0.45, duration: 0.8 }, 0.4)
    }

    const timeline2to3 = gsap.timeline({
      scrollTrigger: {
        trigger: ".the-signature-section",
        start: "10% top",
        end: "bottom top",
        scrub: 1,
      },
    })
    timeline2to3.to(cameraRef.current!.position, { y: -22, z: -5 }, 0)

    // Scene 3 → Scene 4 transition
    const timeline3to4 = gsap.timeline({
      scrollTrigger: {
        trigger: ".the-broadcast-section",
        start: "bottom center",
        end: "bottom top",
        scrub: 1,
      },
    })

    timeline3to4.to(cameraRef.current!.position, { z: 15 }, 0)

    const timeline4to5_1 = gsap.timeline({
      scrollTrigger: {
        trigger: ".the-finality-section",
        start: "top 70%",
        end: "top 20%",
        scrub: 1,
      },
    })

    timeline4to5_1.to(cameraRef.current!.position, { z: 23 }, 0)

    const timeline4to5_2 = gsap.timeline({
      scrollTrigger: {
        trigger: ".the-finality-section",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    })

    // timeline4to5_2.to(cameraRef.current!.position, { y: -80 }, 0)
    timeline4to5_2.to(mempoolRef.current!.position, { y: 80 }, 0)
    timeline4to5_2.to(consensusRef.current!.position, { y: 80 }, 0)
  }, [])

  return (
    <>
      <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 0, 5]} fov={75} />

      {/* Lighting setup */}
      <ambientLight intensity={1} />
      <directionalLight position={[10, 10, 5]} intensity={2} castShadow />
      <pointLight position={[0, 5, 5]} intensity={1} color="#dcc200" />
      <spotLight position={[0, 10, 0]} intensity={1} angle={0.5} penumbra={1} />

      <Environment preset="city" />

      {/* Scene 1: Initiation - Crystal at center */}
      <group ref={initiationRef} position={[0, 0, 0]} visible={true}>
        <InitiationScene />
      </group>

      {/* Scene 2: Signature - Binary Ring, starts behind */}
      <group ref={signatureRef} position={[0, 0, -5]}>
        <SignatureScene innerRingRef={signatureInnerRingRef} outerRingRef={signatureOuterRingRef} />
      </group>

      {/* Scene 3: Mempool - Transaction grid, starts further behind */}
      <group ref={mempoolRef} position={[0, -22, 1]} visible={true}>
        <MempoolScene />
      </group>

      {/* Scene 4: Consensus - Validator pillars with laser beams */}
      <group ref={consensusRef} position={[0, -22, 20]} visible={true}>
        <ConsensusScene />
      </group>

      <FinalityScene />
    </>
  )
}
