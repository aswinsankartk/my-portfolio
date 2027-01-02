"use client"

import React, { useCallback, useEffect, useId, useMemo, useRef } from "react"
import { motion, useAnimationControls, useReducedMotion } from "motion/react"

import { useDimensions } from "@/hooks/use-dimensions"

interface PixelTrailProps {
  pixelSize: number // px
  fadeDuration?: number // ms
  delay?: number // ms
  className?: string
  pixelClassName?: string
}

const PixelTrail: React.FC<PixelTrailProps> = ({
  pixelSize = 20,
  fadeDuration = 500,
  delay = 0,
  className,
  pixelClassName,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const dimensions = useDimensions(containerRef)
  const trailId = useId()
  const pixelAnimations = useRef(new Map<string, () => void>())
  const shouldReduceMotion = useReducedMotion()

  const registerPixelAnimation = useCallback(
    (id: string, animatePixel: (() => void) | null) => {
      if (animatePixel) pixelAnimations.current.set(id, animatePixel)
      else pixelAnimations.current.delete(id)
    },
    [],
  )

  useEffect(() => {
    if (shouldReduceMotion) return

    const handleMouseMove = (e: MouseEvent) => {
      const container = containerRef.current
      if (!container) return

      const rect = container.getBoundingClientRect()
      const x = Math.floor((e.clientX - rect.left) / pixelSize)
      const y = Math.floor((e.clientY - rect.top) / pixelSize)

      pixelAnimations.current.get(`${trailId}-pixel-${x}-${y}`)?.()
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [pixelSize, shouldReduceMotion, trailId])

  const columns = useMemo(
    () => Math.ceil(dimensions.width / pixelSize),
    [dimensions.width, pixelSize]
  )
  const rows = useMemo(
    () => Math.ceil(dimensions.height / pixelSize),
    [dimensions.height, pixelSize]
  )

  if (shouldReduceMotion) return null

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`fixed inset-0 z-0 h-full w-full pointer-events-none ${className ?? ""}`}
    >
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <PixelDot
              key={`${colIndex}-${rowIndex}`}
              id={`${trailId}-pixel-${colIndex}-${rowIndex}`}
              size={pixelSize}
              fadeDuration={fadeDuration}
              delay={delay}
              className={pixelClassName}
              onAnimateReady={registerPixelAnimation}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export default PixelTrail

interface PixelDotProps {
  id: string
  size: number
  fadeDuration: number
  delay: number
  className?: string
  onAnimateReady: (id: string, animatePixel: (() => void) | null) => void
}

const PixelDot: React.FC<PixelDotProps> = React.memo(
  ({ id, size, fadeDuration, delay, className, onAnimateReady }) => {
    const controls = useAnimationControls()

    const animatePixel = useCallback(() => {
      controls.start({
        opacity: [1, 0],
        transition: { duration: fadeDuration / 1000, delay: delay / 1000 },
      })
    }, [controls, delay, fadeDuration])

    useEffect(() => {
      onAnimateReady(id, animatePixel)
      return () => onAnimateReady(id, null)
    }, [id, animatePixel, onAnimateReady])

    return (
      <motion.div
        id={id}
        className={`pointer-events-none ${className ?? ""}`}
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
        initial={{ opacity: 0 }}
        animate={controls}
        exit={{ opacity: 0 }}
      />
    )
  }
)

PixelDot.displayName = "PixelDot"
