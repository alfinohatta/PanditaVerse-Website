"use client"

import { useEffect, useRef } from "react"
import { animate } from "framer-motion"

type AnimatedCounterProps = {
  from: number
  to: number
  animationOptions?: any
}

const AnimatedCounter = ({ from, to, animationOptions }: AnimatedCounterProps) => {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const controls = animate(from, to, {
      duration: 2,
      ease: "easeOut",
      ...animationOptions,
      onUpdate(value) {
        node.textContent = Math.round(value).toLocaleString()
      },
    })

    return () => controls.stop()
  }, [from, to, animationOptions])

  return <span ref={ref} />
}

export default AnimatedCounter
