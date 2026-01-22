import { Float } from "@react-three/drei"
import React from "react"
import { Group } from "three"

const FinalityScene = () => {
  const boxRef = React.useRef<Group>(null!)

  return (
    <group ref={boxRef}>
      <Float speed={10} rotationIntensity={1} floatIntensity={1} position={[0, -22, 18]}>
        <mesh>
          <boxGeometry args={[2.5, 2.5, 2.5]} />
          <meshStandardMaterial color="#1b2833" opacity={0.8} transparent={true} wireframe />
        </mesh>
      </Float>
    </group>
  )
}

export default FinalityScene
