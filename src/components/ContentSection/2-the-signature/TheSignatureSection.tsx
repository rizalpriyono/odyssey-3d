"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const TheSignatureSection = () => {
  const textRef = useRef<HTMLParagraphElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 90%",
        end: "bottom 100%",
        scrub: 1,
      },
    })

    tl.fromTo(textRef.current, { opacity: 0, x: -100 }, { opacity: 1, x: 0, duration: 1 })
  }, [])

  return (
    <section ref={sectionRef} className="h-screen flex justify-center p-20 flex-col the-signature-section">
      <div className="w-[367px]">
        <p ref={textRef} className="text-[64px] leading-20 ">
          Every transaction starts with a Digital Signature. It&apos;s your cryptographic identity.
        </p>
      </div>
    </section>
  )
}

export default TheSignatureSection
