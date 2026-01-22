"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import { useLayoutEffect } from "radix-ui/internal"
import { useRef } from "react"

const TheInitiationSection = () => {
  const textRef = useRef<HTMLDivElement>(null)
  const scrollHintRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const tl = gsap.timeline()

    gsap.set(textRef.current, { y: -50, opacity: 0 })
    gsap.set(scrollHintRef.current, { opacity: 0, y: 40 })

    tl.to(textRef.current, { y: 0, duration: 2, opacity: 1, delay: 0.5, ease: "expo.out" }).to(
      scrollHintRef.current,
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      "-=1",
    )

    // return () => ctx.revert() // Cleanup
  }, [])

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "90% top",
        scrub: 1,
      },
    })

    tl.to(scrollHintRef.current, { opacity: 0, y: -20, duration: 0.5 }, 0)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="h-screen flex items-center p-10 flex-col the-initiation-section justify-center"
    >
      <div ref={textRef} className="text-center space-y-4 mt-28">
        <p className="text-xl">The 60-Second Journey of a Hash</p>
      </div>

      <div
        ref={scrollHintRef}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <p className="text-sm">Scroll to begin</p>
        <div className="w-6 h-10 border-2 border-gray-900 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-gray-900 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}

export default TheInitiationSection
