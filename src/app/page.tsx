import TheInitiationSection from "@/components/ContentSection/1-the-initiation/TheInitiationSection"
import TheSignatureSection from "@/components/ContentSection/2-the-signature/TheSignatureSection"
import TheBroadcastSection from "@/components/ContentSection/3-the-broadcast/TheBroadcastSection"
import TheConsensusSection from "@/components/ContentSection/4-the-consensus/TheConsensusSection"
import TheFinalitySection from "@/components/ContentSection/5-the-finality/TheFinalitySection"
import CanvasContainer from "@/components/Experience/CanvasContainer"
import SmoothScroll from "@/components/SmoothScroller/SmoothScroller"

export default function Page() {
  return (
    <SmoothScroll>
      <main>
        <CanvasContainer />

        <TheInitiationSection />

        <TheSignatureSection />

        <TheBroadcastSection />

        <TheConsensusSection />

        <TheFinalitySection />
      </main>
    </SmoothScroll>
  )
}
