"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ReactLenis } from "lenis/react"

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const hasScrolledToTop = useRef(false)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Scroll to top on mount (browser refresh)
    if (!hasScrolledToTop.current) {
      hasScrolledToTop.current = true

      // Use timeout to ensure scroll happens after Lenis initializes
      const timeoutId = setTimeout(() => {
        window.scrollTo(0, 0)

        // Refresh all ScrollTrigger instances to reset animations
        ScrollTrigger.getAll().forEach((trigger) => {
          trigger.refresh()
        })
      }, 100)

      return () => clearTimeout(timeoutId)
    }
  }, [])

  return (
    <ReactLenis root options={{ lerp: 0.3, duration: 3, smoothWheel: true }}>
      {children}
    </ReactLenis>
  )
}
