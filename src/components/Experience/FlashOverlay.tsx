"use client"

import { useRef, useLayoutEffect, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function FlashOverlay() {
  const overlayRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Flash effect at the end of consensus section
    const flashTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".the-consensus-section",
        start: "80% center",
        end: "95% center",
        scrub: 1,
        onEnter: () => setIsVisible(true),
        onLeaveBack: () => setIsVisible(false),
      },
    })

    if (overlayRef.current) {
      // Animate opacity: 0 → 1 → 0
      flashTimeline.to(overlayRef.current, { opacity: 1, duration: 0.3 }, 0)
      flashTimeline.to(overlayRef.current, { opacity: 0, duration: 0.5 }, 0.5)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 bg-white pointer-events-none z-50"
      style={{ opacity: 0 }}
    />
  )
}
