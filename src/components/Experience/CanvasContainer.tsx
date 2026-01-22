"use client"
import { Canvas } from "@react-three/fiber"
import SceneOrchestrator from "./SceneOrchestrator"
import FlashOverlay from "./FlashOverlay"

export default function CanvasContainer() {
  return (
    <div className="fixed top-0 left-0 w-full h-screen -z-10 pointer-events-none">
      <Canvas shadows gl={{ antialias: true }} dpr={[1, 2]}>
        <SceneOrchestrator />
      </Canvas>
      <FlashOverlay />
    </div>
  )
}
