"use client"

import { useRef, useLayoutEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function TheBroadcastSection() {
  const textRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 100%",
        scrub: 1,
      },
    })

    tl.fromTo(textRef.current, { opacity: 0, x: 100 }, { opacity: 1, x: 0, duration: 1 })
  }, [])

  return (
    <section ref={sectionRef} className="h-screen flex justify-center p-20 flex-col the-broadcast-section items-end">
      <div className="w-[367px] text-right">
        <p ref={textRef} className="text-[52px] leading-20">
          Welcome to the Mempool. Your transaction is waiting for a validator to pick it up.
        </p>
      </div>
    </section>
  )
}
